const { test } = require('node:test');
const assert = require('node:assert/strict');
const { EventEmitter } = require('node:events');
const { createUpdateController } = require('../update-controller');
function fixture(supported = true) {
  const updater = new EventEmitter();
  let calls = 0, installs = 0, tick;
  updater.checkForUpdates = async () => { calls++; updater.emit('checking-for-update'); };
  const controller = createUpdateController({ updater, supported, version: '1.0.17', publish() {},
    install() { installs++; }, timers: { setInterval(fn) { tick = fn; return 1; }, clearInterval() { tick = null; } } });
  return { updater, controller, calls: () => calls, installs: () => installs, tick: () => tick?.() };
}
test('development does not check or install', async () => {
  const f = fixture(false); await f.controller.check(); f.controller.scheduleInstall();
  assert.equal(f.calls(), 0); assert.equal(f.controller.getState().status, 'unsupported');
});
test('simultaneous checks share one request and errors can be retried', async () => {
  const f = fixture(); await Promise.all([f.controller.check(), f.controller.check()]); assert.equal(f.calls(), 1);
  f.updater.emit('error', new Error('test network failure')); await f.controller.check(); assert.equal(f.calls(), 2);
});
test('download state survives reads and cannot be replaced by another check', async () => {
  const f = fixture(); f.updater.emit('update-available', { version: '1.0.18' });
  f.updater.emit('download-progress', { percent: 43.6 }); await f.controller.check();
  assert.equal(f.calls(), 0); assert.equal(f.controller.getState().percent, 43.6);
  assert.equal(f.controller.getState().version, '1.0.18');
});
test('restart requires downloaded update, can be cancelled and installs only once', async () => {
  const f = fixture(); f.controller.scheduleInstall(); assert.equal(f.controller.getState().status, 'idle');
  f.updater.emit('update-downloaded', { version: '1.0.18' }); f.controller.scheduleInstall(); f.tick();
  assert.equal(f.controller.getState().countdownSeconds, 14);
  f.controller.cancelInstall(); f.tick(); assert.equal(f.installs(), 0);
  f.controller.scheduleInstall(); f.controller.scheduleInstall();
  for (let i = 0; i < 16; i++) f.tick();
  await Promise.resolve(); assert.equal(f.installs(), 1); assert.equal(f.controller.getState().status, 'installing');
});
test('a rejected network check resolves to a retryable error', async () => {
  const f = fixture();
  f.updater.checkForUpdates = async () => { throw new Error('offline'); };
  assert.equal((await f.controller.check()).status, 'error');
  f.updater.checkForUpdates = async () => f.updater.emit('update-not-available');
  assert.equal((await f.controller.check()).status, 'none');
});
test('updater errors stop a pending countdown', async () => {
  const f = fixture(); f.updater.emit('update-downloaded', { version: '1.0.18' });
  f.controller.scheduleInstall(); f.updater.emit('error', new Error('installer missing'));
  for (let i = 0; i < 16; i++) f.tick();
  await Promise.resolve(); assert.equal(f.installs(), 0); assert.equal(f.controller.getState().status, 'error');
});

// ---------- intentos de instalación que no se completaron ----------
const { compareVersions } = require('../update-controller');
function memoryAttempts(initial = null) {
  let record = initial;
  return { read: () => record, write: (next) => { record = next; }, get: () => record };
}
function fixtureWith(attempts, version = '1.0.20') {
  const updater = new EventEmitter();
  let tick;
  updater.checkForUpdates = async () => {};
  const controller = createUpdateController({ updater, supported: true, version, publish() {}, install() {},
    attempts, now: () => 1000, timers: { setInterval(fn) { tick = fn; return 1; }, clearInterval() { tick = null; } } });
  return { updater, controller, tick: () => tick?.() };
}
test('versions compare numerically', () => {
  assert.ok(compareVersions('1.0.20', '1.0.9') > 0);
  assert.equal(compareVersions('1.0.20', '1.0.20'), 0);
  assert.ok(compareVersions('1.0.19', '1.1.0') < 0);
});
test('each install attempt is recorded for its version', async () => {
  const store = memoryAttempts();
  const f = fixtureWith(store);
  f.updater.emit('update-downloaded', { version: '1.0.21' });
  f.controller.scheduleInstall();
  for (let i = 0; i < 16; i++) f.tick();
  assert.deepEqual(store.get(), { targetVersion: '1.0.21', attempts: 1, lastAttemptAt: 1000 });
});
test('opening an outdated app after an attempt shows the pending attempt and counts retries', async () => {
  const store = memoryAttempts({ targetVersion: '1.0.21', attempts: 1, lastAttemptAt: 5 });
  const f = fixtureWith(store);
  assert.deepEqual(f.controller.getState().pendingAttempt, { targetVersion: '1.0.21', failedAttempts: 1, lastAttemptAt: 5 });
  f.updater.emit('update-downloaded', { version: '1.0.21' });
  f.controller.scheduleInstall();
  for (let i = 0; i < 16; i++) f.tick();
  assert.equal(store.get().attempts, 2);
});
test('opening the new version clears the record and announces the update once', () => {
  const store = memoryAttempts({ targetVersion: '1.0.20', attempts: 2, lastAttemptAt: 5 });
  const f = fixtureWith(store);
  assert.equal(f.controller.getState().pendingAttempt, null);
  assert.equal(f.controller.getState().justUpdatedTo, '1.0.20');
  assert.equal(store.get(), null);
  f.controller.acknowledgeUpdated();
  assert.equal(f.controller.getState().justUpdatedTo, null);
});
test('a broken attempts file never breaks the updater', () => {
  const f = fixtureWith({ read: () => { throw new Error('corrupt'); }, write: () => { throw new Error('disk'); } });
  assert.equal(f.controller.getState().pendingAttempt, null);
  f.updater.emit('update-downloaded', { version: '1.0.21' });
  f.controller.scheduleInstall();
  for (let i = 0; i < 16; i++) f.tick();
  assert.equal(f.controller.getState().status, 'installing');
});
