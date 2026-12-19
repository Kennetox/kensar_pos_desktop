// Estado persistente del actualizador; independiente de las recargas del renderer.
//
// ``attempts`` (opcional) guarda en disco cada intento de instalación ({ targetVersion, attempts,
// lastAttemptAt }). Si al abrir la caja sigue en una versión anterior a la que intentó instalar,
// el intento falló (p. ej. alguien dijo «No» al permiso de Windows): la pantalla lo muestra hasta
// lograrlo. Si ya está en esa versión, se avisa una vez de que la actualización se completó.

/** Compara versiones «1.0.20»: negativo si a < b, 0 si iguales, positivo si a > b. */
function compareVersions(a, b) {
  const pa = String(a || "0").split(".").map((part) => Number.parseInt(part, 10) || 0);
  const pb = String(b || "0").split(".").map((part) => Number.parseInt(part, 10) || 0);
  for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
    const diff = (pa[i] || 0) - (pb[i] || 0);
    if (diff !== 0) return diff;
  }
  return 0;
}

const NO_ATTEMPTS = { read: () => null, write: () => {} };

function readAttemptsSafely(attempts) {
  try {
    const record = attempts.read();
    if (!record || typeof record.targetVersion !== "string") return null;
    return { targetVersion: record.targetVersion, attempts: Math.max(0, Number(record.attempts) || 0),
      lastAttemptAt: Number(record.lastAttemptAt) || null };
  } catch (error) {
    console.error("Actualización POS: no se pudo leer el registro de intentos", error);
    return null;
  }
}

function writeAttemptsSafely(attempts, record) {
  try { attempts.write(record); } catch (error) { console.error("Actualización POS: no se pudo guardar el intento", error); }
}

function createUpdateController({ updater, supported, version, publish, install, timers = globalThis, attempts = NO_ATTEMPTS, now = Date.now }) {
  let state = { status: supported ? "idle" : "unsupported", currentVersion: version,
    message: supported ? null : "Las actualizaciones automáticas están disponibles en la aplicación instalada de Windows.",
    pendingAttempt: null, justUpdatedTo: null };

  // Resultado del intento anterior (si lo hubo).
  const previous = supported ? readAttemptsSafely(attempts) : null;
  if (previous) {
    if (compareVersions(previous.targetVersion, version) > 0) {
      state.pendingAttempt = { targetVersion: previous.targetVersion, failedAttempts: previous.attempts,
        lastAttemptAt: previous.lastAttemptAt };
    } else {
      state.justUpdatedTo = version;
      writeAttemptsSafely(attempts, null);
    }
  }

  let checking = null;
  let countdown = null;
  const send = (patch) => { state = { ...state, ...patch }; publish(state); return state; };
  const fail = (error) => {
    if (countdown) { timers.clearInterval(countdown); countdown = null; }
    console.error("Actualización POS:", error);
    return send({ status: "error", countdownSeconds: null,
      message: "No se pudo completar la actualización. Comprueba internet y vuelve a intentarlo." });
  };
  const recordAttempt = () => {
    const target = state.version;
    if (!target) return;
    const current = readAttemptsSafely(attempts);
    const count = (current && current.targetVersion === target ? current.attempts : 0) + 1;
    writeAttemptsSafely(attempts, { targetVersion: target, attempts: count, lastAttemptAt: now() });
  };
  updater.autoDownload = true;
  updater.autoInstallOnAppQuit = true;
  if (supported) {
    updater.on("checking-for-update", () => send({ status: "checking", message: null }));
    updater.on("update-available", (info) => send({ status: "available", version: info.version, percent: 0, message: null }));
    updater.on("update-not-available", () => send({ status: "none", lastCheckedAt: now(), message: null }));
    updater.on("download-progress", (p) => send({ status: "downloading", percent: Math.min(100, Math.max(0, Number(p.percent) || 0)) }));
    updater.on("update-downloaded", (info) => send({ status: "downloaded", version: info.version, percent: 100, lastCheckedAt: now(), message: null }));
    updater.on("error", fail);
  }
  return {
    getState: () => state,
    check: async () => {
      if (!supported || ["available", "downloading", "downloaded", "countdown", "installing"].includes(state.status)) return state;
      if (checking) return checking;
      checking = Promise.resolve().then(() => updater.checkForUpdates()).then(() => state).catch(fail).finally(() => { checking = null; });
      return checking;
    },
    scheduleInstall: () => {
      if (state.status !== "downloaded" || countdown) return state;
      send({ status: "countdown", countdownSeconds: 15 });
      countdown = timers.setInterval(() => {
        const seconds = state.countdownSeconds - 1;
        if (seconds > 0) return send({ countdownSeconds: seconds });
        timers.clearInterval(countdown); countdown = null;
        recordAttempt();
        send({ status: "installing", countdownSeconds: 0 });
        Promise.resolve().then(install).catch(fail);
      }, 1000);
      return state;
    },
    cancelInstall: () => {
      if (countdown) { timers.clearInterval(countdown); countdown = null; send({ status: "downloaded", countdownSeconds: null }); }
      return state;
    },
    /** La pantalla ya mostró «actualización completada». */
    acknowledgeUpdated: () => (state.justUpdatedTo ? send({ justUpdatedTo: null }) : state),
  };
}
module.exports = { createUpdateController, compareVersions };
