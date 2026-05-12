@echo off
echo.
echo ============================================
echo   APLIKASI DESA SUKAMAJU v1.0
echo ============================================
echo.

echo [1/2] Menjalankan Backend (Port 5000)...
start "Backend - Aplikasi Desa" cmd /k "cd /d %~dp0backend && node server.js"

timeout /t 2 /nobreak > nul

echo [2/2] Menjalankan Frontend (Port 5173)...
start "Frontend - Aplikasi Desa" cmd /k "cd /d %~dp0frontend && npm run dev"

timeout /t 4 /nobreak > nul

echo.
echo ============================================
echo   APLIKASI SIAP DIAKSES!
echo ============================================
echo.
echo   [LAPTOP]
echo   Warga  : http://localhost:5173
echo   Admin  : http://localhost:5173/admin
echo   API    : http://localhost:5000/api/health
echo.
echo   [HP ANDROID - WiFi yang sama]
echo   Warga  : http://192.168.1.15:5173
echo   Admin  : http://192.168.1.15:5173/admin
echo.
echo   Login Admin: admin / admin123
echo.
echo ============================================
echo.
echo Tekan tombol apapun untuk membuka browser...
pause > nul
start http://localhost:5173
