@echo off
cd /d "%~dp0dist"
echo Digital Mitra demo: http://localhost:8080/
echo Keep this window open while using the app. Press Ctrl+C to stop.
where py >nul 2>nul
if %errorlevel%==0 (
  start "" http://localhost:8080/
  py -m http.server 8080 --bind 127.0.0.1
) else (
  where python >nul 2>nul
  if %errorlevel%==0 (
    start "" http://localhost:8080/
    python -m http.server 8080 --bind 127.0.0.1
  ) else (
    echo Python not found. Use XAMPP as described in README.md.
    pause
  )
)
