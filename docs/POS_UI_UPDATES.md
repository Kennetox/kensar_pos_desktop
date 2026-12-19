# Pantallas de la caja sin instalador (desde 1.0.22)

La caja funciona siempre con una copia local de la interfaz (`pos-ui/`), también sin internet. Desde 1.0.22
esa copia se puede renovar sin instalador: la caja descarga un paquete firmado de pantallas nuevas y lo usa.

## Cómo funciona

1. **Publicar** (`node scripts/publish-pos-ui.cjs`): compila la interfaz desde `../kensar_frontend` (debe coincidir
   con `origin/main`), la empaqueta (`gzip` de un JSON con los archivos), firma el manifiesto con Ed25519 y sube
   ambos al release **prerelease** `pos-ui-channel` de este repositorio. Conserva los 3 últimos paquetes.
2. **Descargar** (`main.js` → `checkPosUiUpdate`, a los 20 s de abrir y cada 10 min): la caja lee
   `pos-ui-manifest.json`, comprueba la firma con la clave pública de `pos-ui-key.js`, y si la interfaz es más
   nueva que la suya y compatible (`minDesktopVersion` ≤ versión de la app) descarga el paquete, verifica sha256 y
   tamaño, lo desempaqueta en `userData/pos-ui-bundles/<id>` y lo deja «listo» (`ui-bundle.js`).
3. **Aplicar en un momento tranquilo**: la pantalla (`PosUiUpdater` en el frontend) pide `pos-ui:apply` cuando
   nadie toca la caja durante 45 s (5 s en el inicio de sesión) y no está en cobro, devoluciones, cambios,
   abonos ni separados. La app cambia de carpeta y recarga la misma pantalla (mismo origen: la sesión y el carrito
   guardado siguen). Si no se aplica antes, se aplica al próximo arranque.
4. **Vuelta atrás**: unas pantallas descargadas que no confirman su arranque (`pos-ui:ready`) en 12 s, o que no
   lo confirmaron en la sesión anterior, se marcan como malas, se borran y la caja vuelve a las del instalador.
   Esa interfaz no se vuelve a descargar.
5. **Instalador más nuevo gana**: si el instalador trae una interfaz compilada después de la descargada, se usa
   la del instalador.

El panel (Configuración → Estaciones POS → «i») muestra qué pantallas tiene cada caja (cabecera
`X-Metrik-Pos-Ui` en el latido) frente a las últimas publicadas.

## Cuándo hace falta instalador

Solo si la interfaz usa algo nuevo de la app (preload/main: impresión, cajón, offline, actualizador…). En ese
caso sube `minDesktopVersion` en `kensar_frontend/desktop-pos/ui-compat.json` a la versión de la app que lo trae:
las cajas más viejas siguen con sus pantallas hasta instalarla.

## Proceso de despliegue (automático)

Cada push a `main` de `kensar_frontend` que toque la interfaz ejecuta su workflow
`.github/workflows/publish-pos-ui.yml`: pruebas del POS, compilación, firma y publicación en `pos-ui-channel` con este
mismo script (`POS_UI_CI=1`). Secretos del repo del frontend: `POS_UI_SIGNING_KEY` (clave privada) y
`POS_UI_PUBLISH_TOKEN` (token de grano fino con «Contents: read and write» solo sobre kensar_pos_desktop; si caduca,
el workflow falla y hay que renovarlo).

A mano (si el workflow falla o para volver a publicar): `node scripts/publish-pos-ui.cjs` en este repo con el frontend
en `origin/main`. Para probar sin subir: `node scripts/publish-pos-ui.cjs --dry-run`.

## Clave de firma

- Privada: `~/.metrik/pos-ui-signing-key.pem` en el equipo de Kenneth (permisos 600). **No va en ningún
  repositorio.** Guarda una copia en un gestor de contraseñas: sin ella no se pueden publicar pantallas (habría
  que sacar un instalador con una clave nueva).
- Pública: `pos-ui-key.js` (va dentro de la app).
- Si la privada se filtra: genera otra, cambia `pos-ui-key.js`, publica un instalador y borra los paquetes del
  canal firmados con la vieja.

## No hacer

- No borrar ni marcar como estable el release `pos-ui-channel` (las cajas lo consultan; el actualizador de
  instaladores ignora los prerelease).
- No editar `pos-ui/` a mano: se genera con `npm run build:pos-ui`.
