@echo off
setlocal
cd /d "%~dp0"
echo [1/2] Installing LearnHub frontend dependencies...
call npm install
if errorlevel 1 goto failed

echo [2/2] Installing LearnHub backend dependencies...
cd server
call npm install
if errorlevel 1 goto failed
if not exist .env copy .env.example .env
cd ..
echo.
echo Setup complete.
echo Next: edit server\.env with your MySQL password and a private JWT_SECRET.
echo Then run setup-database.bat once, followed by start-dev.bat.
pause
exit /b 0
:failed
echo.
echo Installation failed. Check the npm error above and try again.
pause
exit /b 1
