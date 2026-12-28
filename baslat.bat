@echo off
setlocal
cd /d "%~dp0"

set PORT=8000
set PY=
set HERMES_PY=%LOCALAPPDATA%\hermes\tools\python-3.14.9+20261021-win32-x64\python.exe

if exist "%HERMES_PY%" set PY=%HERMES_PY%
if not defined PY (
  py --version >nul 2>nul && set PY=py
)
if not defined PY (
  python --version >nul 2>nul && set PY=python
)

if not defined PY (
  echo Python was not found on this PC.
  echo Install Python from https://www.python.org/downloads/ and tick "Add python.exe to PATH".
  pause
  exit /b 1
)

:findport
netstat -ano | findstr /c:":%PORT% " | findstr /c:"LISTENING" >nul 2>nul
if not errorlevel 1 (
  set /a PORT+=1
  if %PORT% GTR 8010 goto noport
  goto findport
)

start "GuMruk HTTP Server" /min %PY% -m http.server %PORT%
ping -n 3 127.0.0.1 >nul

powershell -NoProfile -ExecutionPolicy Bypass -Command "$ok=$false; for($i=0;$i -lt 20;$i++){ try { $r=Invoke-WebRequest -Uri 'http://localhost:%PORT%/' -UseBasicParsing -TimeoutSec 2; if($r.StatusCode -eq 200){$ok=$true; break} } catch {} Start-Sleep -Milliseconds 500 }; if($ok){exit 0} else {exit 1}"
if errorlevel 1 (
  echo The server did not answer on port %PORT%.
  echo Open this address manually: http://localhost:%PORT%/
  pause
  exit /b 1
)

start "" "http://localhost:%PORT%/"
echo.
echo Panel is running: http://localhost:%PORT%/
echo To stop the panel, close the "GuMruk HTTP Server" window.
pause
exit /b 0

:noport
echo No free port found between 8000 and 8010.
pause
exit /b 1
