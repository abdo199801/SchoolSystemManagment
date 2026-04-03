# École Excellence - Start All Services Script
# This script starts both frontend and backend services in separate terminals

Write-Host "╔════════════════════════════════════════════════════════════════╗" -ForegroundColor Cyan
Write-Host "║          École Excellence - Starting All Services             ║" -ForegroundColor Cyan
Write-Host "╚════════════════════════════════════════════════════════════════╝" -ForegroundColor Cyan
Write-Host ""

$projectPath = Split-Path -Parent $MyInvocation.MyCommand.Path
Write-Host "📁 Project Path: $projectPath" -ForegroundColor Yellow
Write-Host ""

# Kill any existing processes on ports 5000 and 5173
Write-Host "🔍 Checking for existing processes on ports 5000 and 5173..." -ForegroundColor Magenta
$existingBackend = Get-NetTCPConnection -LocalPort 5000 -ErrorAction SilentlyContinue | Select-Object OwningProcess
$existingFrontend = Get-NetTCPConnection -LocalPort 5173 -ErrorAction SilentlyContinue | Select-Object OwningProcess

if ($existingBackend) {
    Write-Host "⚠️  Found existing process on port 5000, killing it..." -ForegroundColor Yellow
    Stop-Process -Id $existingBackend.OwningProcess -Force -ErrorAction SilentlyContinue
    Start-Sleep -Milliseconds 500
}

if ($existingFrontend) {
    Write-Host "⚠️  Found existing process on port 5173, killing it..." -ForegroundColor Yellow
    Stop-Process -Id $existingFrontend.OwningProcess -Force -ErrorAction SilentlyContinue
    Start-Sleep -Milliseconds 500
}

Write-Host ""
Write-Host "✨ Starting services..." -ForegroundColor Green
Write-Host ""

# Start Backend in new Terminal Window
Write-Host "📦 Backend Service" -ForegroundColor Cyan
Write-Host "─────────────────────────────────────────────────────────────" -ForegroundColor Gray
Write-Host "Starting Node.js Express API on port 5000..." -ForegroundColor White

$backendPath = Join-Path $projectPath "backend"
$startBackendCmd = "cd '$backendPath' && npm start"
Start-Process powershell -ArgumentList "-NoExit", "-Command", $startBackendCmd -WindowStyle Normal

Write-Host "✅ Backend terminal opened" -ForegroundColor Green
Write-Host ""

# Wait a moment for backend to start
Start-Sleep -Seconds 2

# Start Frontend in new Terminal Window
Write-Host "⚛️  Frontend Service" -ForegroundColor Cyan
Write-Host "─────────────────────────────────────────────────────────────" -ForegroundColor Gray
Write-Host "Starting React + Vite dev server on port 5173..." -ForegroundColor White

$startFrontendCmd = "cd '$projectPath' && npm run dev"
Start-Process powershell -ArgumentList "-NoExit", "-Command", $startFrontendCmd -WindowStyle Normal

Write-Host "✅ Frontend terminal opened" -ForegroundColor Green
Write-Host ""

# Display status
Write-Host "╔════════════════════════════════════════════════════════════════╗" -ForegroundColor Green
Write-Host "║                  ✅ ALL SERVICES STARTING                     ║" -ForegroundColor Green
Write-Host "╚════════════════════════════════════════════════════════════════╝" -ForegroundColor Green
Write-Host ""

Write-Host "📊 Service Status:" -ForegroundColor Yellow
Write-Host "─────────────────────────────────────────────────────────────" -ForegroundColor Gray
Write-Host "🔵 Backend (API)   → http://localhost:5000/api" -ForegroundColor Cyan
Write-Host "   Command: npm start" -ForegroundColor Gray
Write-Host ""
Write-Host "🔵 Frontend (React) → http://localhost:5173" -ForegroundColor Cyan
Write-Host "   Command: npm run dev" -ForegroundColor Gray
Write-Host ""

Write-Host "⏱️  Services are starting in separate terminals above..." -ForegroundColor Yellow
Write-Host "   Give them 10-15 seconds to fully start" -ForegroundColor Yellow
Write-Host ""

Write-Host "🌐 Once ready, open your browser to: http://localhost:5173" -ForegroundColor Green
Write-Host ""

Write-Host "📝 Tips:" -ForegroundColor Magenta
Write-Host "   • Both terminals will stay open for logging" -ForegroundColor White
Write-Host "   • Ctrl+C in either terminal to stop that service" -ForegroundColor White
Write-Host "   • Changes will auto-reload in React" -ForegroundColor White
Write-Host "   • API logs will show in backend terminal" -ForegroundColor White
Write-Host ""

Write-Host "❌ To stop all services:" -ForegroundColor Yellow
Write-Host "   1. Close the backend terminal (Ctrl+C then close window)" -ForegroundColor White
Write-Host "   2. Close the frontend terminal (Ctrl+C then close window)" -ForegroundColor White
Write-Host ""
