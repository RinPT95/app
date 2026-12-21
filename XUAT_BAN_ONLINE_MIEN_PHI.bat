@echo off
chcp 65001 >nul
setlocal
set "APP_ROOT=%~dp0"
if "%APP_ROOT:~-1%"=="\" set "APP_ROOT=%APP_ROOT:~0,-1%"
cd /d "%APP_ROOT%"
title Xuat Ban Web RinApp v11.0 ^& Tao Link Ngan Da Thiet Bi

echo ==========================================================================
echo   XUAT BAN WEBSITE RINAPP v11.0 LEN MANG MIEN PHI (DUNG CHO MOI THIET BI)
echo   Copyright (c) - Tien Pham - BQLDA DTXD Cong trinh Nong Nghiep TP Dong Nai
echo ==========================================================================
echo.
echo   Chon phuong thuc xuat ban:
echo     [1] Day 1-Click len GitHub Pages (Link ngan https://rinpt95.github.io/app + Tu rut gon is.gd)
echo     [2] Mo trang Netlify Drop (Keo tha thu muc rinapp-ap-net -^> Co link HTTPS sau 15 giay)
echo     [3] Mo trang rut gon link thu cong mien phi (is.gd)
echo.
set /p "CHOICE=Nhap lua chon (1, 2 hoac 3) roi nhan Enter [mac dinh 1]: "
if "%CHOICE%"=="" set "CHOICE=1"

if "%CHOICE%"=="1" goto :ghpages
if "%CHOICE%"=="2" goto :netlify
if "%CHOICE%"=="3" goto :shorten
echo Lua chon khong hop le.
pause
exit /b 0

:ghpages
if not exist "tools\push_github.ps1" goto :missing_ps
set "PS_EXE=%SystemRoot%\System32\WindowsPowerShell\v1.0\powershell.exe"
if not exist "%PS_EXE%" set "PS_EXE=powershell"
"%PS_EXE%" -NoProfile -ExecutionPolicy Bypass -File "tools\push_github.ps1"
pause
exit /b 0

:missing_ps
echo [LOI] Khong tim thay tools\push_github.ps1. Hay giai nen day du thu muc truoc khi chay.
pause
exit /b 1

:netlify
echo Dang mo https://app.netlify.com/drop ...
echo Hay keo tha thu muc [%APP_ROOT%] vao khung tren trinh duyet.
start "" "https://app.netlify.com/drop"
pause
exit /b 0

:shorten
start "" "https://is.gd/"
pause
exit /b 0
