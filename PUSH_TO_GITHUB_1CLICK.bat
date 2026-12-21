@echo off
chcp 65001 >nul
setlocal
title Day Website RinApp v11.0 len GitHub Pages ^& Tao Link Ngan (RinPT95/app)
pushd "%~dp0"

if exist "tools\push_github.ps1" goto :RUN_PS
echo.
echo [LOI] Khong tim thay tep tools\push_github.ps1!
echo Hay giai nen TOAN BO file ZIP ra mot thu muc truoc khi chay (khong nhap truc tiep ben trong file ZIP).
echo.
popd
pause
exit /b 1

:RUN_PS
set "PS_EXE=%SystemRoot%\System32\WindowsPowerShell\v1.0\powershell.exe"
if not exist "%PS_EXE%" set "PS_EXE=powershell"

"%PS_EXE%" -NoProfile -ExecutionPolicy Bypass -File "tools\push_github.ps1"
echo.
popd
pause
exit /b 0
