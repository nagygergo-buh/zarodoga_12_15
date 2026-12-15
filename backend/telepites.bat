@echo off
cd /d "%~dp0"
echo Backend fuggosegek telepitese...
npm install
if errorlevel 1 (
  echo A telepites nem sikerult. Ellenorizd az internetkapcsolatot es a Node.js telepitest.
  pause
  exit /b 1
)
echo A backend fuggosegei telepitve a backend\node_modules mappaba.
pause
