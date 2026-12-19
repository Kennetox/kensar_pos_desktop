// Pantallas de la caja que se actualizan sin instalador.
//
// La caja siempre funciona con una copia local de la interfaz (pos-ui), también sin internet.
// Esa copia viene en el instalador y, además, se puede renovar descargando un paquete firmado:
//   - manifiesto firmado con Ed25519 (la clave pública va dentro de la app), con el id de la
//     interfaz, la versión mínima de la app que necesita y el sha256 del paquete;
//   - paquete = gzip(JSON con los archivos en base64): solo módulos de Node, sin dependencias.
// Se usa la más nueva entre la del instalador y la descargada. Una descargada que no confirma su
// arranque (pos-ui:ready) se marca como mala y la caja vuelve a la del instalador.

const crypto = require("crypto");
const fs = require("fs");
const path = require("path");
const zlib = require("zlib");
const { compareVersions } = require("./update-controller");

const BUNDLE_FORMAT = "metrik-pos-ui/1";
const MANIFEST_FORMAT = "metrik-pos-ui-manifest/1";
const BUILD_FILE = "ui-build.json";
const REQUIRED_ROUTES = [
  path.join("login-pos", "index.html"),
  path.join("pos", "index.html"),
  path.join("dashboard", "index.html"),
  path.join("dashboard", "sales", "index.html"),
];
const MAX_BUNDLE_BYTES = 60 * 1024 * 1024;
const SAFE_ID = /^[A-Za-z0-9._-]{1,120}$/;

const sha256 = (buffer) => crypto.createHash("sha256").update(buffer).digest("hex");

const readBuildInfo = (dir) => {
  try {
    const info = JSON.parse(fs.readFileSync(path.join(dir, BUILD_FILE), "utf8"));
    return info && typeof info.id === "string" ? info : null;
  } catch {
    return null;
  }
};

const buildTime = (info) => {
  const time = Date.parse(info?.builtAt || "");
  return Number.isFinite(time) ? time : 0;
};

const hasRequiredRoutes = (dir) => REQUIRED_ROUTES.every((route) => fs.existsSync(path.join(dir, route)));

const isCompatible = (minDesktopVersion, appVersion) =>
  !minDesktopVersion || compareVersions(appVersion, minDesktopVersion) >= 0;

const listFiles = (dir, base = dir) => {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...listFiles(full, base));
    else if (entry.isFile()) out.push(path.relative(base, full));
  }
  return out.sort();
};

/** Huella del contenido (sin el sello ui-build.json): iguales = mismas pantallas. */
const contentDigest = (dir) => {
  const hash = crypto.createHash("sha256");
  for (const relative of listFiles(dir)) {
    if (relative === BUILD_FILE) continue;
    hash.update(relative.split(path.sep).join("/"));
    hash.update("\0");
    hash.update(fs.readFileSync(path.join(dir, relative)));
    hash.update("\0");
  }
  return hash.digest("hex");
};

/** Empaqueta una carpeta pos-ui (lo usa el script de publicación). */
const packBundle = (dir) => {
  const files = listFiles(dir).map((relative) => ({
    path: relative.split(path.sep).join("/"),
    data: fs.readFileSync(path.join(dir, relative)).toString("base64"),
  }));
  return zlib.gzipSync(Buffer.from(JSON.stringify({ format: BUNDLE_FORMAT, files })), { level: 9 });
};

const safeRelativePath = (value) => {
  const text = String(value || "");
  if (!text || text.includes("\0") || text.startsWith("/") || text.includes("\\") || /^[A-Za-z]:/.test(text)) return null;
  const parts = text.split("/");
  if (parts.some((part) => part === "" || part === "." || part === "..")) return null;
  return parts.join(path.sep);
};

/** Desempaqueta en `destDir` (que no debe existir). Rechaza rutas que salgan de la carpeta. */
const unpackBundle = (buffer, destDir) => {
  const parsed = JSON.parse(zlib.gunzipSync(buffer, { maxOutputLength: MAX_BUNDLE_BYTES * 2 }).toString("utf8"));
  if (parsed?.format !== BUNDLE_FORMAT || !Array.isArray(parsed.files)) {
    throw new Error("Paquete de interfaz con formato desconocido");
  }
  const root = path.resolve(destDir);
  fs.mkdirSync(root, { recursive: true });
  for (const file of parsed.files) {
    const relative = safeRelativePath(file?.path);
    if (!relative || typeof file.data !== "string") throw new Error("Ruta no válida en el paquete de interfaz");
    const target = path.resolve(root, relative);
    if (!target.startsWith(`${root}${path.sep}`)) throw new Error("Ruta no válida en el paquete de interfaz");
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, Buffer.from(file.data, "base64"));
  }
  return parsed.files.length;
};

/** Firma el texto del manifiesto (lo usa el script de publicación). */
const signManifest = (payload, privateKeyPem) => {
  const text = JSON.stringify(payload);
  const signature = crypto.sign(null, Buffer.from(text, "utf8"), privateKeyPem).toString("base64");
  return JSON.stringify({ payload: text, signature }, null, 2);
};

/** Comprueba la firma y devuelve el contenido del manifiesto. Lanza un error si no es válido. */
const parseSignedManifest = (raw, publicKeyPem) => {
  const outer = typeof raw === "string" ? JSON.parse(raw) : raw;
  if (typeof outer?.payload !== "string" || typeof outer?.signature !== "string") {
    throw new Error("Manifiesto de interfaz incompleto");
  }
  const valid = crypto.verify(
    null,
    Buffer.from(outer.payload, "utf8"),
    publicKeyPem,
    Buffer.from(outer.signature, "base64")
  );
  if (!valid) throw new Error("La firma del manifiesto de interfaz no es válida");
  const payload = JSON.parse(outer.payload);
  const build = payload?.build;
  const bundle = payload?.bundle;
  if (
    payload?.format !== MANIFEST_FORMAT ||
    !SAFE_ID.test(String(build?.id || "")) ||
    !buildTime(build) ||
    typeof bundle?.url !== "string" ||
    !/^https:\/\//.test(bundle.url) ||
    !/^[a-f0-9]{64}$/.test(String(bundle?.sha256 || "")) ||
    !Number.isFinite(bundle?.size) ||
    bundle.size <= 0 ||
    bundle.size > MAX_BUNDLE_BYTES
  ) {
    throw new Error("Manifiesto de interfaz con datos no válidos");
  }
  return payload;
};

const EMPTY_STATE = { active: null, staged: null, pendingVerify: null, bad: [], lastCheckedAt: null, lastError: null };

class PosUiStore {
  constructor({ userDataDir, bundledDir, appVersion }) {
    this.root = path.join(userDataDir, "pos-ui-bundles");
    this.statePath = path.join(userDataDir, "pos-ui-state.json");
    this.bundledDir = bundledDir;
    this.appVersion = appVersion;
  }

  readState() {
    try {
      const parsed = JSON.parse(fs.readFileSync(this.statePath, "utf8"));
      return { ...EMPTY_STATE, ...parsed, bad: Array.isArray(parsed?.bad) ? parsed.bad.slice(-20) : [] };
    } catch {
      return { ...EMPTY_STATE, bad: [] };
    }
  }

  writeState(next) {
    fs.mkdirSync(path.dirname(this.statePath), { recursive: true });
    const tmp = `${this.statePath}.tmp`;
    fs.writeFileSync(tmp, JSON.stringify(next, null, 2));
    fs.renameSync(tmp, this.statePath);
    return next;
  }

  update(patch) {
    return this.writeState({ ...this.readState(), ...patch });
  }

  bundleDir(id) {
    if (!SAFE_ID.test(String(id || ""))) throw new Error("Id de interfaz no válido");
    return path.join(this.root, id);
  }

  bundledInfo() {
    return readBuildInfo(this.bundledDir);
  }

  /** Una interfaz descargada es usable si está completa, es compatible y es más nueva que la del instalador. */
  usable(id, state = this.readState()) {
    if (!id || state.bad.includes(id)) return null;
    let dir;
    try {
      dir = this.bundleDir(id);
    } catch {
      return null;
    }
    const info = readBuildInfo(dir);
    if (!info || info.id !== id || !hasRequiredRoutes(dir)) return null;
    if (!isCompatible(info.minDesktopVersion, this.appVersion)) return null;
    if (buildTime(info) <= buildTime(this.bundledInfo())) return null;
    return { dir, info };
  }

  /**
   * Al arrancar: si la interfaz que se estaba probando nunca confirmó su arranque, se descarta;
   * si hay una descargada lista, pasa a ser la activa (arrancar es un momento seguro).
   */
  prepareStartup() {
    let state = this.readState();
    if (state.pendingVerify) {
      state = this.markBad(state.pendingVerify, "No confirmó el arranque en la sesión anterior");
    }
    if (state.staged && this.usable(state.staged, state)) {
      const current = this.usable(state.active, state);
      const staged = this.usable(state.staged, state);
      if (!current || buildTime(staged.info) > buildTime(current.info)) {
        state = this.writeState({ ...state, active: state.staged, staged: null });
      }
    }
    return this.resolveActive(state);
  }

  /** Carpeta que debe servir la caja ahora mismo. */
  resolveActive(state = this.readState()) {
    const downloaded = this.usable(state.active, state);
    if (downloaded) return { source: "downloaded", dir: downloaded.dir, info: downloaded.info };
    return { source: "bundled", dir: this.bundledDir, info: this.bundledInfo() };
  }

  beginVerification(id) {
    return this.update({ pendingVerify: id });
  }

  markVerified() {
    const state = this.readState();
    return state.pendingVerify ? this.writeState({ ...state, pendingVerify: null }) : state;
  }

  markBad(id, reason) {
    const state = this.readState();
    const next = {
      ...state,
      bad: state.bad.includes(id) ? state.bad : [...state.bad, id].slice(-20),
      active: state.active === id ? null : state.active,
      staged: state.staged === id ? null : state.staged,
      pendingVerify: state.pendingVerify === id ? null : state.pendingVerify,
      lastError: reason || "Interfaz descartada",
    };
    try {
      fs.rmSync(this.bundleDir(id), { recursive: true, force: true });
    } catch {
      // un id raro no impide volver a la interfaz del instalador
    }
    return this.writeState(next);
  }

  /** ¿Vale la pena descargar esta interfaz? */
  shouldDownload(build) {
    const state = this.readState();
    if (!SAFE_ID.test(String(build?.id || "")) || state.bad.includes(build.id)) return false;
    if (!isCompatible(build.minDesktopVersion, this.appVersion)) return false;
    if (state.staged === build.id && this.usable(build.id, state)) return false;
    const newest = Math.max(
      buildTime(this.resolveActive(state).info),
      buildTime(this.usable(state.staged, state)?.info)
    );
    return buildTime(build) > newest;
  }

  /** Verifica y desempaqueta un paquete descargado; queda listo para aplicarse. */
  stage(build, buffer, expected) {
    if (buffer.length !== expected.size || sha256(buffer) !== expected.sha256) {
      throw new Error("El paquete de interfaz descargado no coincide con el manifiesto");
    }
    const finalDir = this.bundleDir(build.id);
    const partial = `${finalDir}.partial`;
    fs.rmSync(partial, { recursive: true, force: true });
    try {
      unpackBundle(buffer, partial);
      const info = readBuildInfo(partial);
      if (!info || info.id !== build.id) throw new Error("El paquete no corresponde a la interfaz anunciada");
      if (!hasRequiredRoutes(partial)) throw new Error("Al paquete de interfaz le faltan pantallas obligatorias");
      fs.rmSync(finalDir, { recursive: true, force: true });
      fs.renameSync(partial, finalDir);
    } catch (error) {
      fs.rmSync(partial, { recursive: true, force: true });
      throw error;
    }
    const state = this.update({ staged: build.id, lastError: null });
    this.prune([state.active, state.staged]);
    return this.usable(build.id, state);
  }

  /** Pasa la interfaz descargada a activa (la llama la pantalla cuando es un momento seguro). */
  applyStaged() {
    const state = this.readState();
    const staged = this.usable(state.staged, state);
    if (!staged) return null;
    this.writeState({ ...state, active: state.staged, staged: null, pendingVerify: state.staged });
    return { source: "downloaded", dir: staged.dir, info: staged.info };
  }

  prune(keep) {
    if (!fs.existsSync(this.root)) return;
    const keepSet = new Set(keep.filter(Boolean));
    for (const entry of fs.readdirSync(this.root)) {
      if (!keepSet.has(entry)) fs.rmSync(path.join(this.root, entry), { recursive: true, force: true });
    }
  }
}

module.exports = {
  BUILD_FILE,
  MANIFEST_FORMAT,
  PosUiStore,
  buildTime,
  contentDigest,
  hasRequiredRoutes,
  isCompatible,
  packBundle,
  parseSignedManifest,
  readBuildInfo,
  sha256,
  signManifest,
  unpackBundle,
};
