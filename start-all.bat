@echo off
REM École Excellence - Start All Services Batch Script
REM This script starts both frontend and backend services in separate terminals

color 0B
cls

echo.
echo ╔════════════════════════════════════════════════════════════════╗
echo ║          École Excellence - Starting All Services             ║
echo ╚════════════════════════════════════════════════════════════════╝
echo.

REM Get the directory where this script is located
set "PROJECT_PATH=%~dp0"
set "BACKEND_PATH=%PROJECT_PATH%backend"

echo 📁 Project Path: %PROJECT_PATH%
echo.

REM Kill any existing processes on ports 5000 and 5173
echo 🔍 Checking for existing processes on ports 5000 and 5173...
echo.

REM Try to kill process on port 5000
for /f "tokens=5" %%a in ('netstat -ano ^| findstr :5000') do (
    echo ⚠️  Found existing process on port 5000 (PID: %%a), killing it...
    taskkill /PID %%a /F /T 2>nul
)

REM Try to kill process on port 5173
for /f "tokens=5" %%a in ('netstat -ano ^| findstr :5173') do (
    echo ⚠️  Found existing process on port 5173 (PID: %%a), killing it...
    taskkill /PID %%a /F /T 2>nul
)

timeout /t 1 /nobreak >nul

echo.
echo ✨ Starting services...
echo.

REM Start Backend in new CMD window
echo 📦 Backend Service
echo ─────────────────────────────────────────────────────────────
echo Starting Node.js Express API on port 5000...
echo.

start "École Excellence - Backend API" cmd /k "cd /d %BACKEND_PATH% && npm start"

REM Wait for backend to start
timeout /t 2 /nobreak >nul

echo ✅ Backend terminal opened
echo.

REM Start Frontend in new CMD window
echo ⚛️  Frontend Service
echo ─────────────────────────────────────────────────────────────
echo Starting React + Vite dev server on port 5173...
echo.

start "École Excellence - Frontend React" cmd /k "cd /d %PROJECT_PATH% && npm run dev"

echo ✅ Frontend terminal opened
echo.

echo.
echo ╔════════════════════════════════════════════════════════════════╗
echo ║                  ✅ ALL SERVICES STARTING                     ║
echo ╚════════════════════════════════════════════════════════════════╝
echo.

echo 📊 Service Status:
echo ─────────────────────────────────────────────────────────────
echo 🔵 Backend (API)    http://localhost:5000/api
echo    Command: npm start
echo.
echo 🔵 Frontend (React)  http://localhost:5173
echo    Command: npm run dev
echo.

echo ⏱️  Services are starting in separate terminals above...
echo    Give them 10-15 seconds to fully start
echo.

echo 🌐 Once ready, open your browser to: http://localhost:5173
echo.

echo 📝 Tips:
echo    • Both terminals will stay open for logging
echo    • Close terminal or Ctrl+C to stop a service
echo    • Changes will auto-reload in React
echo    • API logs will show in backend terminal
echo.

echo ❌ To stop all services:
echo    1. Close the backend terminal (type 'exit' or Ctrl+C)
echo    2. Close the frontend terminal (type 'exit' or Ctrl+C)
echo.

pause
