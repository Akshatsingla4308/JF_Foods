@echo off
setlocal
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Install Node.js 22 LTS, then run this file again.
  pause
  exit /b 1
)
if not exist node_modules\next\package.json (
  call npm install
  if errorlevel 1 (
    echo Dependency installation failed. Check your internet connection and npm registry access.
    pause
    exit /b 1
  )
)
if not exist .env.local copy .env.example .env.local >nul
echo Starting Jadli Foods at http://localhost:3000
call npm run dev
