#!/usr/bin/env node
// Publica las pantallas de la caja (pos-ui) para que las cajas se actualicen sin instalador.
//
//   node scripts/publish-pos-ui.cjs            compila desde ../kensar_frontend, firma y sube
//   node scripts/publish-pos-ui.cjs --dry-run  compila, firma y deja los archivos en dist/pos-ui-channel
//
// Requisitos: la clave privada en ~/.metrik/pos-ui-signing-key.pem (o POS_UI_SIGNING_KEY_FILE),
// `gh` autenticado con permiso sobre Kennetox/kensar_pos_desktop, y el frontend en main sin cambios
// locales (salvo --allow-dirty). Detalle en docs/POS_UI_UPDATES.md.

const { execFileSync } = require("child_process");
const fs = require("fs");
const os = require("os");
const path = require("path");
const { MANIFEST_FORMAT, contentDigest, packBundle, parseSignedManifest, readBuildInfo, sha256, signManifest, hasRequiredRoutes } = require("../ui-bundle");
const { POS_UI_PUBLIC_KEY, POS_UI_CHANNEL_TAG, POS_UI_MANIFEST_NAME } = require("../pos-ui-key");

const REPO = "Kennetox/kensar_pos_desktop";
const KEEP_BUNDLES = 3;
const args = new Set(process.argv.slice(2));
const dryRun = args.has("--dry-run");
const allowDirty = args.has("--allow-dirty");

const desktopRoot = path.resolve(__dirname, "..");
const frontendRoot = path.resolve(process.env.POS_UI_FRONTEND_DIR || path.join(desktopRoot, "..", "kensar_frontend"));
// En GitHub Actions el frontend es justo el commit que se subió: no hace falta compararlo con origin/main.
const inCi = process.env.POS_UI_CI === "1";
const outDir = path.join(desktopRoot, "dist", "pos-ui-channel");

const run = (cmd, cmdArgs, options = {}) => execFileSync(cmd, cmdArgs, { encoding: "utf8", ...options }).trim();
const fail = (message) => {
  console.error(`✗ ${message}`);
  process.exit(1);
};

// 1. El frontend debe ser exactamente lo publicado en main.
const status = run("git", ["status", "--porcelain", "--", "app", "lib", "desktop-pos", "public", "scripts"], { cwd: frontendRoot });
if (status && !allowDirty) fail("El frontend tiene cambios sin commit (usa --allow-dirty solo para pruebas).");
if (!inCi) {
  run("git", ["fetch", "-q", "origin", "main"], { cwd: frontendRoot });
  const head = run("git", ["rev-parse", "HEAD"], { cwd: frontendRoot });
  const remote = run("git", ["rev-parse", "origin/main"], { cwd: frontendRoot });
  if (head !== remote && !allowDirty) fail("El frontend local no coincide con origin/main: publica primero la web.");
}

// 2. Compilar a una carpeta temporal (no toca pos-ui/ del instalador).
const buildDir = fs.mkdtempSync(path.join(os.tmpdir(), "metrik-pos-ui-"));
console.log("Compilando pantallas de la caja…");
execFileSync("npm", ["--prefix", frontendRoot, "run", "build:desktop-pos"], {
  stdio: "inherit",
  env: { ...process.env, POS_UI_TARGET: buildDir },
});
const build = readBuildInfo(buildDir);
if (!build || !hasRequiredRoutes(buildDir)) fail("La compilación no generó pantallas completas.");
if (build.dirty && !allowDirty) fail("La compilación salió marcada con cambios locales.");

// 3. Si las pantallas son idénticas a las publicadas, no se publica nada (las cajas no recargan sin motivo).
const digest = contentDigest(buildDir);
const published = (() => {
  try {
    const raw = run("curl", ["-fsSL", "--max-time", "20", `https://github.com/${REPO}/releases/download/${POS_UI_CHANNEL_TAG}/${POS_UI_MANIFEST_NAME}`]);
    return parseSignedManifest(raw, POS_UI_PUBLIC_KEY);
  } catch {
    return null;
  }
})();
if (published?.build?.contentSha256 === digest && !args.has("--force")) {
  console.log(`Sin cambios en las pantallas (iguales a ${published.build.id}): no se publica nada.`);
  fs.rmSync(buildDir, { recursive: true, force: true });
  process.exit(0);
}

// 4. Empaquetar y firmar.
const bundle = packBundle(buildDir);
const bundleName = `pos-ui-${build.id}.gz`;
const payload = {
  format: MANIFEST_FORMAT,
  build: {
    id: build.id,
    builtAt: build.builtAt,
    commit: build.commit,
    minDesktopVersion: build.minDesktopVersion,
    contentSha256: digest,
  },
  bundle: {
    url: `https://github.com/${REPO}/releases/download/${POS_UI_CHANNEL_TAG}/${bundleName}`,
    sha256: sha256(bundle),
    size: bundle.length,
  },
  publishedAt: new Date().toISOString(),
};
const keyFile = process.env.POS_UI_SIGNING_KEY_FILE || path.join(os.homedir(), ".metrik", "pos-ui-signing-key.pem");
const signingKey = process.env.POS_UI_SIGNING_KEY || (fs.existsSync(keyFile) ? fs.readFileSync(keyFile, "utf8") : "");
if (!signingKey.trim()) fail(`No encuentro la clave de firma (POS_UI_SIGNING_KEY o ${keyFile}).`);
const manifest = signManifest(payload, signingKey);
parseSignedManifest(manifest, POS_UI_PUBLIC_KEY); // la clave privada corresponde a la de las cajas

fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, bundleName), bundle);
fs.writeFileSync(path.join(outDir, POS_UI_MANIFEST_NAME), manifest);
fs.rmSync(buildDir, { recursive: true, force: true });
console.log(`Pantallas ${build.id} (commit ${build.commit}, app mínima ${build.minDesktopVersion}): ${(bundle.length / 1024 / 1024).toFixed(1)} MB`);

if (dryRun) {
  console.log(`--dry-run: archivos en ${outDir}; no se subió nada.`);
  process.exit(0);
}

// 5. Subir: primero el paquete, después el manifiesto (las cajas nunca ven un manifiesto sin su paquete).
const releaseExists = (() => {
  try {
    run("gh", ["release", "view", POS_UI_CHANNEL_TAG, "-R", REPO, "--json", "tagName"]);
    return true;
  } catch {
    return false;
  }
})();
if (!releaseExists) {
  run("gh", [
    "release", "create", POS_UI_CHANNEL_TAG, "-R", REPO, "--prerelease", "--target", "main",
    "--title", "Pantallas de la caja (canal automático)",
    "--notes", "Canal de pantallas de Metrik POS - Caja. No es un instalador: lo usan las cajas para actualizar sus pantallas. No lo borres ni lo marques como versión estable.",
  ]);
}
run("gh", ["release", "upload", POS_UI_CHANNEL_TAG, path.join(outDir, bundleName), "-R", REPO, "--clobber"]);
run("gh", ["release", "upload", POS_UI_CHANNEL_TAG, path.join(outDir, POS_UI_MANIFEST_NAME), "-R", REPO, "--clobber"]);

// 6. Conservar solo los últimos paquetes (por si una caja aún descarga el anterior).
const assets = JSON.parse(run("gh", ["release", "view", POS_UI_CHANNEL_TAG, "-R", REPO, "--json", "assets"])).assets
  .filter((asset) => /^pos-ui-.+\.gz$/.test(asset.name))
  .sort((a, b) => String(b.createdAt || b.name).localeCompare(String(a.createdAt || a.name)));
for (const old of assets.slice(KEEP_BUNDLES)) {
  if (old.name === bundleName) continue;
  run("gh", ["release", "delete-asset", POS_UI_CHANNEL_TAG, old.name, "-R", REPO, "-y"]);
}
console.log(`✓ Publicadas. Las cajas con la app ${build.minDesktopVersion} o más nueva las tomarán en unos minutos.`);
