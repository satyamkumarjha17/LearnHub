@echo off
setlocal
cd /d "%~dp0"
echo This imports the LearnHub schema into your local MySQL server.
echo Make sure MySQL is running and server\.env has the correct DB credentials.
echo.
mysql -u root -p < server\database\schema.sql
if errorlevel 1 goto failed
cd server
call npm run seed
if errorlevel 1 goto failed
cd ..
echo.
echo Database schema and course seed data are ready.
pause
exit /b 0
:failed
echo Database setup failed. Confirm MySQL is installed, running, and available on PATH.
pause
exit /b 1
