@echo off
rem ============================================================
rem  Build ban Windows: OnTapTCDN.exe + bo cai OnTapTCDN-Setup.exe
rem  Can .NET Framework 4.5+ (co san tren Windows 10/11).
rem  Ket qua nam trong thu muc dist\
rem ============================================================
setlocal
set "ROOT=%~dp0.."
set "DIST=%ROOT%\dist"
set "CSC=%WINDIR%\Microsoft.NET\Framework64\v4.0.30319\csc.exe"
if not exist "%CSC%" set "CSC=%WINDIR%\Microsoft.NET\Framework\v4.0.30319\csc.exe"
set "FW=%WINDIR%\Microsoft.NET\Framework64\v4.0.30319"
if not exist "%FW%" set "FW=%WINDIR%\Microsoft.NET\Framework\v4.0.30319"

if exist "%DIST%" rmdir /s /q "%DIST%"
mkdir "%DIST%\payload"

echo [1/3] Bien dich OnTapTCDN.exe ...
"%CSC%" /nologo /codepage:65001 /optimize+ /target:winexe /win32icon:"%~dp0app.ico" /reference:System.Windows.Forms.dll /reference:System.Drawing.dll /out:"%DIST%\payload\OnTapTCDN.exe" "%~dp0Launcher.cs"
if errorlevel 1 goto fail

echo [2/3] Dong goi thu muc app ...
xcopy "%ROOT%\app" "%DIST%\payload\app\" /e /i /q /y >nul
powershell -NoProfile -Command "Add-Type -AssemblyName System.IO.Compression.FileSystem; [IO.Compression.ZipFile]::CreateFromDirectory('%DIST%\payload', '%DIST%\payload.zip', 'Optimal', $false)"
if errorlevel 1 goto fail

echo [3/3] Bien dich bo cai OnTapTCDN-Setup.exe ...
"%CSC%" /nologo /codepage:65001 /optimize+ /target:winexe /win32icon:"%~dp0app.ico" /reference:System.Windows.Forms.dll /reference:System.Drawing.dll /reference:"%FW%\System.IO.Compression.dll" /reference:"%FW%\System.IO.Compression.FileSystem.dll" /resource:"%DIST%\payload.zip",payload.zip /out:"%DIST%\OnTapTCDN-Setup.exe" "%~dp0Setup.cs"
if errorlevel 1 goto fail

copy /y "%DIST%\payload\OnTapTCDN.exe" "%ROOT%\OnTapTCDN.exe" >nul
echo.
echo Xong: %DIST%\OnTapTCDN-Setup.exe
exit /b 0
:fail
echo Build THAT BAI.
exit /b 1
