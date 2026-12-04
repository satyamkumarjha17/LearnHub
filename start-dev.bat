@echo off
setlocal
cd /d "%~dp0"
if not exist server\.env (
  echo server\.env is missing. Run setup.bat and configure the database first.
  pause
  exit /b 1
)
start "LearnHub API" cmd /k "cd /d "%~dp0server" && npm run dev"
start "LearnHub Frontend" cmd /k "cd /d "%~dp0" && npm run dev"
