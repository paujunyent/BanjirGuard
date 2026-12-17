@echo off
setlocal
cd /d "%~dp0"
set "BG_EXE="
for %%V in (14 13 12 11) do (
 if not defined BG_EXE if exist "%USERPROFILE%\AppData\Local\Python\pythoncore-3.%%V-64\python.exe" set "BG_EXE=%USERPROFILE%\AppData\Local\Python\pythoncore-3.%%V-64\python.exe"
 if not defined BG_EXE if exist "%USERPROFILE%\AppData\Local\Programs\Python\Python3%%V\python.exe" set "BG_EXE=%USERPROFILE%\AppData\Local\Programs\Python\Python3%%V\python.exe"
)
if defined BG_EXE (
 "%BG_EXE%" -B backend\server.py --open
) else (
 py -3 -V >nul 2>nul
 if errorlevel 1 (python -B backend\server.py --open) else (py -3 -B backend\server.py --open)
)
if errorlevel 1 (
 echo Periksa Python 3.11 atau lebih baru dan port 8765. Lihat README.md.
 pause
)

