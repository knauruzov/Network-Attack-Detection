@echo off
echo ========================================
echo   Network Attack Detection System
echo   Opening Website...
echo ========================================
echo.

REM Open the website in default browser
start index.html

echo.
echo Website opened in your default browser!
echo.
echo Alternative: Run Python HTTP server
echo   python -m http.server 8000
echo   Then visit: http://localhost:8000
echo.
pause
