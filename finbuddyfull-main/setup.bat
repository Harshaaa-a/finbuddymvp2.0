@echo off
REM FinBuddy Setup Script for Windows
REM This script helps you set up FinBuddy quickly

echo.
echo ========================================
echo    FinBuddy Setup Script (Windows)
echo ========================================
echo.

REM Check if Node.js is installed
echo Checking prerequisites...
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Node.js is not installed
    echo Please install Node.js from https://nodejs.org
    pause
    exit /b 1
)

for /f "tokens=*" %%i in ('node --version') do set NODE_VERSION=%%i
echo [OK] Node.js %NODE_VERSION% found

REM Check if npm is installed
where npm >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] npm is not installed
    pause
    exit /b 1
)

for /f "tokens=*" %%i in ('npm --version') do set NPM_VERSION=%%i
echo [OK] npm %NPM_VERSION% found
echo.

REM Install dependencies
echo Installing dependencies...
call npm install

if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Failed to install dependencies
    pause
    exit /b 1
)

echo [OK] Dependencies installed successfully
echo.

REM Check if .env exists
if exist .env (
    echo [WARNING] .env file already exists
    set /p OVERWRITE="Do you want to overwrite it? (y/N): "
    if /i "%OVERWRITE%"=="y" (
        copy /y .env.example .env >nul
        echo [OK] Created new .env file
    ) else (
        echo Keeping existing .env file
    )
) else (
    copy .env.example .env >nul
    echo [OK] Created .env file from template
)
echo.

REM Prompt for Supabase credentials
echo ========================================
echo    Supabase Configuration
echo ========================================
echo Get your credentials from: https://supabase.com
echo.

set /p SUPABASE_URL="Enter your Supabase URL (or press Enter to skip): "
set /p SUPABASE_KEY="Enter your Supabase Anon Key (or press Enter to skip): "

if not "%SUPABASE_URL%"=="" if not "%SUPABASE_KEY%"=="" (
    powershell -Command "(gc .env) -replace 'EXPO_PUBLIC_SUPABASE_URL=.*', 'EXPO_PUBLIC_SUPABASE_URL=%SUPABASE_URL%' | Out-File -encoding ASCII .env"
    powershell -Command "(gc .env) -replace 'EXPO_PUBLIC_SUPABASE_ANON_KEY=.*', 'EXPO_PUBLIC_SUPABASE_ANON_KEY=%SUPABASE_KEY%' | Out-File -encoding ASCII .env"
    echo [OK] Supabase credentials saved
) else (
    echo [WARNING] Skipped Supabase configuration
    echo You can add credentials later in .env file
)
echo.

REM Prompt for AI API key
echo ========================================
echo    AI Configuration
echo ========================================
echo Choose your AI provider:
echo 1. Groq (Recommended - Fast ^& Free)
echo 2. OpenRouter (Alternative)
echo.

set /p AI_CHOICE="Enter choice (1 or 2, or press Enter to skip): "

if "%AI_CHOICE%"=="1" (
    echo.
    echo Get your Groq API key from: https://console.groq.com
    set /p GROQ_KEY="Enter your Groq API Key: "
    
    if not "%GROQ_KEY%"=="" (
        powershell -Command "(gc .env) -replace 'EXPO_PUBLIC_GROQ_API_KEY=.*', 'EXPO_PUBLIC_GROQ_API_KEY=%GROQ_KEY%' | Out-File -encoding ASCII .env"
        echo [OK] Groq API key saved
    )
) else if "%AI_CHOICE%"=="2" (
    echo.
    echo Get your OpenRouter API key from: https://openrouter.ai
    set /p OPENROUTER_KEY="Enter your OpenRouter API Key: "
    
    if not "%OPENROUTER_KEY%"=="" (
        powershell -Command "(gc .env) -replace 'EXPO_PUBLIC_OPENROUTER_API_KEY=.*', 'EXPO_PUBLIC_OPENROUTER_API_KEY=%OPENROUTER_KEY%' | Out-File -encoding ASCII .env"
        echo [OK] OpenRouter API key saved
    )
) else (
    echo [WARNING] Skipped AI configuration
    echo You can add API key later in .env file
)
echo.

REM Summary
echo ========================================
echo    Setup Summary
echo ========================================
echo.

if not "%SUPABASE_URL%"=="" (
    echo [OK] Supabase configured
) else (
    echo [WARNING] Supabase not configured
)

if not "%GROQ_KEY%"=="" (
    echo [OK] AI configured
) else if not "%OPENROUTER_KEY%"=="" (
    echo [OK] AI configured
) else (
    echo [WARNING] AI not configured
)

echo.
echo ========================================
echo    Next Steps
echo ========================================
echo.

if "%SUPABASE_URL%"=="" (
    echo 1. Set up Supabase:
    echo    - Go to https://supabase.com
    echo    - Create a new project
    echo    - Run supabase/schema.sql in SQL Editor
    echo    - Run supabase/seed.sql in SQL Editor
    echo    - Add credentials to .env file
    echo.
)

if "%GROQ_KEY%"=="" if "%OPENROUTER_KEY%"=="" (
    echo 2. Set up AI:
    echo    - Go to https://console.groq.com (recommended)
    echo    - Create an API key
    echo    - Add key to .env file
    echo.
)

echo 3. Start the development server:
echo    npm run dev
echo.

echo 4. Open the app:
echo    - Press 'w' for web
echo    - Press 'i' for iOS simulator
echo    - Press 'a' for Android emulator
echo    - Scan QR code with Expo Go app
echo.

echo ========================================
echo    Documentation
echo ========================================
echo - Quick Start: QUICK_START.md
echo - Full Setup: SETUP.md
echo - API Docs: API_DOCS.md
echo - Troubleshooting: TROUBLESHOOTING.md
echo.

echo [SUCCESS] Setup complete!
echo.
echo Run 'npm run dev' to start developing!
echo.
pause
