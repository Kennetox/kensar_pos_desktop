const { test } = require("node:test");
const assert = require("node:assert/strict");
const crypto = require("node:crypto");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const zlib = require("node:zlib");
const {
  MANIFEST_FORMAT,
  PosUiStore,
  packBundle,
  parseSignedManifest,
  sha256,
  signManifest,
  unpackBundle,
} = require("../ui-bundle");

const ROUTES = ["login-pos/index.html", "pos/index.html", "dashboard/index.html", "dashboard/sales/index.html"];

function tempDir() {
  return fs.mkdtempSync(path.join(os.tmpdir(), "pos-ui-test-"));
}

function makeUi(dir, build) {
  for (const route of ROUTES) {
    fs.mkdirSync(path.dirname(path.join(dir, route)), { recursive: true });
    fs.writeFileSync(path.join(dir, route), `<html>${build.id}</html>`);
  }
  fs.mkdirSync(path.join(dir, "_next", "static"), { recursive: true });
  fs.writeFileSync(path.join(dir, "_next", "static", "app.js"), `console.log(${JSON.stringify(build.id)})`);
  fs.writeFileSync(path.join(dir, "ui-build.json"), JSON.stringify(build));
  return dir;
}

function keys() {
  const { publicKey, privateKey } = crypto.generateKeyPairSync("ed25519");
  return {
    publicPem: publicKey.export({ type: "spki", format: "pem" }),
    privatePem: privateKey.export({ type: "pkcs8", format: "pem" }),
  };
}

const build = (id, builtAt, minDesktopVersion = "1.0.22") => ({ id, builtAt, commit: "abc1234", minDesktopVersion });

function fixture({ bundledAt = "2026-12-19T10:00:00.000Z", appVersion = "1.0.22" } = {}) {
  const userData = tempDir();
  const bundledDir = makeUi(tempDir(), build("bundled", bundledAt));
  const store = new PosUiStore({ userDataDir: userData, bundledDir, appVersion });
  const publish = (id, builtAt, min) => {
    const info = build(id, builtAt, min);
    const buffer = packBundle(makeUi(tempDir(), info));
    return { info, buffer, expected: { size: buffer.length, sha256: sha256(buffer) } };
  };
  return { userData, bundledDir, store, publish };
}

test("pack and unpack round-trip keeps every file", () => {
  const source = makeUi(tempDir(), build("ui-1", "2026-12-19T12:00:00.000Z"));
  const dest = path.join(tempDir(), "out");
  unpackBundle(packBundle(source), dest);
  assert.equal(fs.readFileSync(path.join(dest, "_next", "static", "app.js"), "utf8"), 'console.log("ui-1")');
  assert.ok(fs.existsSync(path.join(dest, "dashboard", "sales", "index.html")));
});

test("unpack rejects paths that escape the folder", () => {
  for (const bad of ["../evil.js", "/etc/passwd", "a/../../b", "C:/x", "a\\b"]) {
    const buffer = zlib.gzipSync(Buffer.from(JSON.stringify({ format: "metrik-pos-ui/1", files: [{ path: bad, data: "" }] })));
    assert.throws(() => unpackBundle(buffer, path.join(tempDir(), "out")), /Ruta no válida/);
  }
});

test("signed manifest verifies, and tampering or another key is rejected", () => {
  const { publicPem, privatePem } = keys();
  const payload = {
    format: MANIFEST_FORMAT,
    build: build("20261219T120000Z-abc1234", "2026-12-19T12:00:00.000Z"),
    bundle: { url: "https://example.com/pos-ui.gz", sha256: "a".repeat(64), size: 10 },
  };
  const signed = signManifest(payload, privatePem);
  assert.deepEqual(parseSignedManifest(signed, publicPem), payload);

  const tampered = JSON.parse(signed);
  tampered.payload = tampered.payload.replace("example.com", "evil.com");
  assert.throws(() => parseSignedManifest(JSON.stringify(tampered), publicPem), /firma/);
  assert.throws(() => parseSignedManifest(signed, keys().publicPem), /firma/);
});

test("manifest with an http url or a bad id is rejected even if signed", () => {
  const { publicPem, privatePem } = keys();
  const base = { format: MANIFEST_FORMAT, build: build("ok-id", "2026-12-19T12:00:00.000Z"), bundle: { url: "https://x/y", sha256: "b".repeat(64), size: 5 } };
  assert.throws(() => parseSignedManifest(signManifest({ ...base, bundle: { ...base.bundle, url: "http://x/y" } }, privatePem), publicPem), /no válidos/);
  assert.throws(() => parseSignedManifest(signManifest({ ...base, build: { ...base.build, id: "../x" } }, privatePem), publicPem), /no válidos/);
});

test("without downloads the bundled interface is used", () => {
  const { store, bundledDir } = fixture();
  const active = store.prepareStartup();
  assert.equal(active.source, "bundled");
  assert.equal(active.dir, bundledDir);
});

test("a newer download is staged, applied, verified and used on next start", () => {
  const { store, publish } = fixture();
  const next = publish("ui-2", "2026-12-19T12:00:00.000Z");
  assert.equal(store.shouldDownload(next.info), true);
  store.stage(next.info, next.buffer, next.expected);
  assert.equal(store.shouldDownload(next.info), false, "ya está descargada");

  const applied = store.applyStaged();
  assert.equal(applied.info.id, "ui-2");
  assert.equal(store.readState().pendingVerify, "ui-2");
  store.markVerified();

  const restarted = store.prepareStartup();
  assert.equal(restarted.source, "downloaded");
  assert.equal(restarted.info.id, "ui-2");
});

test("staged interface becomes active at startup (safe moment)", () => {
  const { store, publish } = fixture();
  const next = publish("ui-3", "2026-12-19T12:00:00.000Z");
  store.stage(next.info, next.buffer, next.expected);
  assert.equal(store.prepareStartup().info.id, "ui-3");
  assert.equal(store.readState().staged, null);
});

test("an interface that never confirmed its start is discarded and never downloaded again", () => {
  const { store, publish } = fixture();
  const next = publish("ui-4", "2026-12-19T12:00:00.000Z");
  store.stage(next.info, next.buffer, next.expected);
  store.applyStaged(); // la app se cerró o se colgó antes de pos-ui:ready
  const restarted = store.prepareStartup();
  assert.equal(restarted.source, "bundled");
  assert.ok(store.readState().bad.includes("ui-4"));
  assert.equal(store.shouldDownload(next.info), false);
});

test("older or incompatible interfaces are not downloaded", () => {
  const { store, publish } = fixture({ bundledAt: "2026-12-19T15:00:00.000Z", appVersion: "1.0.22" });
  assert.equal(store.shouldDownload(publish("old", "2026-12-19T12:00:00.000Z").info), false);
  assert.equal(store.shouldDownload(publish("needs-new-app", "2026-12-20T12:00:00.000Z", "1.0.30").info), false);
  assert.equal(store.shouldDownload(publish("fine", "2026-12-20T12:00:00.000Z", "1.0.22").info), true);
});

test("a corrupted download is rejected and leaves no partial folder", () => {
  const { store, publish, userData } = fixture();
  const next = publish("ui-5", "2026-12-19T12:00:00.000Z");
  const corrupted = Buffer.from(next.buffer);
  corrupted[corrupted.length - 1] ^= 0xff;
  assert.throws(() => store.stage(next.info, corrupted, next.expected), /no coincide/);
  assert.equal(store.readState().staged, null);
  assert.equal(fs.existsSync(path.join(userData, "pos-ui-bundles", "ui-5.partial")), false);
});

test("a bundle whose build id does not match the manifest is rejected", () => {
  const { store, publish } = fixture();
  const real = publish("real-id", "2026-12-19T12:00:00.000Z");
  const claimed = { ...real.info, id: "other-id" };
  assert.throws(() => store.stage(claimed, real.buffer, real.expected), /no corresponde/);
});

test("installer with a newer bundled interface wins over an older download", () => {
  const first = fixture();
  const next = first.publish("ui-6", "2026-12-19T12:00:00.000Z");
  first.store.stage(next.info, next.buffer, next.expected);
  first.store.applyStaged();
  first.store.markVerified();
  // Se instala una versión cuya interfaz es más nueva que la descargada.
  fs.writeFileSync(path.join(first.bundledDir, "ui-build.json"), JSON.stringify(build("bundled-new", "2026-12-20T00:00:00.000Z")));
  assert.equal(first.store.prepareStartup().source, "bundled");
});
