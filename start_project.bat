@echo off
title AI Agent Security Gateway Launcher
echo ========================================================
echo   AI AGENT SECURITY GATEWAY (Enterprise v2.4)
echo   Starting Backend Control Plane and Frontend UI...
echo ========================================================
echo.

cd /d "%~dp0"

echo [1/3] Launching Backend Server on port 5000...
start "AI Gateway Backend [Port 5000]" cmd /k "cd server && node src/server.js"

timeout /t 2 /nobreak >nul

echo [2/3] Launching Frontend Vite Client on port 5173...
start "AI Gateway Frontend [Port 5173]" cmd /k "cd client && npm run dev"

timeout /t 3 /nobreak >nul

echo [3/3] Opening Browser at http://localhost:5173...
start http://localhost:5173

echo.
echo ========================================================
echo   System running!
echo   Frontend: http://localhost:5173
echo   Backend:  http://localhost:5000
echo ========================================================
echo Press any key to close this launcher window (servers stay open)...
pause >nul
