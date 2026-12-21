@echo off
chcp 65001 >nul
setlocal
set "APP_ROOT=%~dp0"
if "%APP_ROOT:~-1%"=="\" set "APP_ROOT=%APP_ROOT:~0,-1%"
cd /d "%APP_ROOT%"
title RinApp v11.0 - May Chu Xem Truoc Cuc Bo (Port 8080)
echo ========================================================================
echo   Khoi dong may chu xem truoc RinApp v11.0 tai http://localhost:8080
echo   Copyright (c) - Tien Pham - BQLDA DTXD Cong trinh Nong Nghiep TP Dong Nai
echo   Nhan Ctrl+C de dung may chu khi xong.
echo ========================================================================
where python >nul 2>nul
if errorlevel 1 goto :open_direct
start "" "http://localhost:8080"
python -m http.server 8080
if errorlevel 1 pause
exit /b 0

:open_direct
echo Khong tim thay Python. Dang mo truc tiep index.html...
start "" "%APP_ROOT%\index.html"
pause
exit /b 0
