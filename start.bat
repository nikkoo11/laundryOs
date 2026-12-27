@echo off
setlocal
cd /d "%~dp0"
title LaundryOS
if exist ".venv\Scripts\python.exe" (
    ".venv\Scripts\python.exe" launch.py
) else (
    where py >nul 2>&1
    if errorlevel 1 (
        python launch.py
    ) else (
        py -3 launch.py
    )
)
if errorlevel 1 (
    echo LaundryOS could not start. Check the message above and Python 3.10+.
    pause
    exit /b 1
)
