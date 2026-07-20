@echo off
title Mis gastos
cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 (
  echo.
  echo No se encontro Node.js.
  echo Instala Node 22 o superior desde https://nodejs.org y vuelve a ejecutar este archivo.
  echo.
  pause
  exit /b 1
)

if not exist "node_modules" (
  echo.
  echo Instalando dependencias por primera vez, esto puede tardar un poco...
  echo.
  call npm install
  if errorlevel 1 (
    echo.
    echo Hubo un error instalando las dependencias.
    pause
    exit /b 1
  )
)

echo.
echo Iniciando la app... se abrira sola en tu navegador.
echo Para cerrarla, cierra esta ventana o pulsa Ctrl+C.
echo.
call npm run dev -- --open

pause
