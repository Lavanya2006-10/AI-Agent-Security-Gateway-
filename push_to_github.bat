@echo off
title Push Project to GitHub
echo ========================================================
echo   AI Agent Security Gateway - GitHub Push
echo ========================================================
echo.
cd /d "%~dp0"

echo Current Git Remote:
git remote -v
echo.
echo Pushing branch 'main' to GitHub (https://github.com/Lavanya2006-10/ai-agent-security-gateway)...
echo.
echo If a GitHub browser popup appears, click 'Sign in with your browser'.
echo.

git push -u origin main --force

echo.
if %ERRORLEVEL% EQU 0 (
    echo ========================================================
    echo   SUCCESS! Project uploaded to GitHub successfully!
    echo   Visit: https://github.com/Lavanya2006-10/ai-agent-security-gateway
    echo ========================================================
) else (
    echo ========================================================
    echo   Push encountered an error. 
    echo   Make sure you clicked 'Create repository' on GitHub first!
    echo ========================================================
)

echo.
pause
