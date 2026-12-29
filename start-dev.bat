@echo off
cd /d "%~dp0"
echo Starting Portfolio Dev Server...
node_modules\.bin\vite.cmd
pause
