@echo off
echo 🚀 Setting up Real-time Chat Application...

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed. Please install Node.js first.
    pause
    exit /b 1
)

echo ✅ Node.js version: 
node --version

REM Install root dependencies
echo 📦 Installing root dependencies...
call npm install

REM Install server dependencies
echo 📦 Installing server dependencies...
cd server
call npm install
cd ..

REM Install client dependencies
echo 📦 Installing client dependencies...
cd client
call npm install
cd ..

REM Create environment file
echo 🔧 Creating environment file...
if not exist "server\.env" (
    copy "server\env.example" "server\.env"
    echo ✅ Created server\.env file
    echo ⚠️  Please update server\.env with your Google OAuth credentials
) else (
    echo ✅ server\.env already exists
)

echo.
echo 🎉 Setup complete!
echo.
echo Next steps:
echo 1. Update server\.env with your Google OAuth credentials
echo 2. Run 'npm run dev' to start both server and client
echo 3. Open http://localhost:3000 in your browser
echo.
echo For Google OAuth setup:
echo 1. Go to https://console.cloud.google.com/
echo 2. Create a new project or select existing one
echo 3. Enable Google+ API
echo 4. Create OAuth 2.0 credentials
echo 5. Add http://localhost:3001/auth/google/callback to redirect URIs
echo 6. Copy Client ID and Client Secret to server\.env
pause 