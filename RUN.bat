@echo off
echo ========================================
echo    BST Visualizer - Starting...
echo ========================================
echo.

if not exist "node_modules" (
    echo ERROR: Dependencies not installed!
    echo Please run SETUP.bat first.
    echo.
    pause
    exit /b 1
)

echo Starting development server...
echo Your browser will open automatically.
echo.
echo Press Ctrl+C to stop the server.
echo ========================================
echo.

call npm run dev
