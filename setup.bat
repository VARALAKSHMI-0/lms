@echo off
REM LMS Project Setup Script for Windows
REM This script sets up both backend and frontend

echo.
echo Learning Management System - Setup Script
echo ==========================================
echo.

REM Backend Setup
echo Setting up Backend...
cd server

if not exist ".env" (
    echo Creating .env file...
    copy .env.example .env
    echo [OK] .env file created
) else (
    echo [OK] .env file already exists
)

echo Installing backend dependencies...
call npm install

echo [OK] Backend setup complete
echo.

REM Frontend Setup
echo Setting up Frontend...
cd ..\client

if not exist ".env" (
    echo Creating .env file...
    copy .env.example .env
    echo [OK] .env file created
) else (
    echo [OK] .env file already exists
)

echo Installing frontend dependencies...
call npm install

echo [OK] Frontend setup complete
echo.

REM Summary
echo ==========================================
echo [OK] Setup Complete!
echo ==========================================
echo.
echo Next steps:
echo 1. Start Backend:  cd server ^&^& npm run dev
echo 2. Start Frontend: cd client ^&^& npm start
echo 3. Seed Data:      cd server ^&^& npm run seed
echo.
echo Demo credentials:
echo   Admin: admin@lms.com / Admin@123
echo   Student: student1@lms.com / Student@123
echo.
echo Open http://localhost:3000 in your browser
echo.
pause
