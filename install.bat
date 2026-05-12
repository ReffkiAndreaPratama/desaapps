@echo off
echo.
echo ============================================
echo   INSTALL APLIKASI DESA SUKAMAJU
echo ============================================
echo.

echo [1/2] Install backend dependencies...
cd backend
call npm install
if %errorlevel% neq 0 (
    echo ERROR: Gagal install backend dependencies
    pause
    exit /b 1
)

echo.
echo [2/2] Install frontend dependencies...
cd ..\frontend
call npm install
if %errorlevel% neq 0 (
    echo ERROR: Gagal install frontend dependencies
    pause
    exit /b 1
)

cd ..
echo.
echo ============================================
echo   INSTALASI SELESAI!
echo ============================================
echo.
echo Jalankan aplikasi dengan: start.bat
echo.
pause
