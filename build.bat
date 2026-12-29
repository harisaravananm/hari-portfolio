@echo off
set "PATH=C:\Users\hp\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin;%PATH%"
cd /d "C:\Users\hp\Desktop\myPortfolio"
echo Building Portfolio for Production...
npm run build
