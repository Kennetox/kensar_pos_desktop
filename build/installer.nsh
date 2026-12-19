; Ganchos propios del instalador NSIS de Metrik POS - Caja.
;
; Desde la 1.0.21 la caja se instala «por usuario» (sin el aviso de permisos de Windows en cada
; actualización). Las cajas que venían de la instalación antigua «para todos los usuarios»
; (C:\Program Files) quedarían con dos copias y dos iconos: aquí se retira la antigua UNA sola vez.
; Ese paso pide permiso a Windows (la última vez); si se pulsa «No», la caja nueva funciona igual
; y se vuelve a intentar en la siguiente actualización.
; Las ventas guardadas y la configuración (carpeta de datos del usuario) no se tocan: el
; desinstalador solo las borra con --delete-app-data, que aquí no se usa.

!macro customInstall
  ${if} $installMode != "all"
    ReadRegStr $R8 HKLM "${INSTALL_REGISTRY_KEY}" InstallLocation
    ${if} $R8 != ""
    ${andIf} ${FileExists} "$R8\${UNINSTALL_FILENAME}"
      DetailPrint "Retirando la instalación anterior para todos los usuarios..."
      ; _?= hace que el instalador espere a que termine (así no cierra la caja nueva al arrancar).
      ExecShellWait "runas" "$R8\${UNINSTALL_FILENAME}" '/allusers /S _?=$R8'
    ${endIf}
  ${endIf}
!macroend
