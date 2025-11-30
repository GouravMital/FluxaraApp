@echo off
REM Fluxara Mobile App Build Script for Windows
REM This script helps build and deploy the Fluxara mobile app

echo 🚀 Fluxara Mobile App Build Script
echo ==================================
echo.

:menu
echo Select an option:
echo 1. Build and Sync
echo 2. Open Android Studio
echo 3. Open Xcode
echo 4. Run on Android Device
echo 5. Run on iOS Device
echo 6. Exit
echo.

set /p choice=Enter your choice (1-6): 

if "%choice%"=="1" goto build_and_sync
if "%choice%"=="2" goto open_android
if "%choice%"=="3" goto open_ios
if "%choice%"=="4" goto run_android
if "%choice%"=="5" goto run_ios
if "%choice%"=="6" goto exit_script

echo ❌ Invalid choice. Please try again.
echo.
goto menu

:build_and_sync
echo 📦 Building React app...
call npm run build

echo 🔄 Syncing with Capacitor...
call npx cap sync

echo ✅ Build and sync completed!
echo.
pause
goto menu

:open_android
echo 📱 Opening Android project...
call npx cap open android
goto menu

:open_ios
echo 🍎 Opening iOS project...
call npx cap open ios
goto menu

:run_android
echo 🚀 Running on Android device...
call npx cap run android
goto menu

:run_ios
echo 🚀 Running on iOS device...
call npx cap run ios
goto menu

:exit_script
echo 👋 Goodbye!
exit /b 0