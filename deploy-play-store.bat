@echo off
echo 🚀 Fluxara Play Store Deployment Script
echo =======================================
echo.
echo This script will guide you through deploying Fluxara to the Google Play Store.
echo.
echo 📋 PREREQUISITES CHECK:
echo.
echo 1. Google Play Console Account
echo    - Visit: https://play.google.com/console
echo    - Pay $25 one-time developer fee
echo    - Complete account verification
echo.
echo 2. Android Studio
echo    - Download: https://developer.android.com/studio
echo    - Install Android SDK and tools
echo.
echo 3. App Signing Keystore
echo    - Required for signing your app
echo    - Keep this secure and backed up
echo.
echo 📝 APP INFORMATION:
echo.
echo App Name: Fluxara
echo Package: com.fluxara.app
echo Version: 1.0.0
echo.
echo 🎯 DEPLOYMENT STEPS:
echo.
echo STEP 1: Build Production App
echo npm run build
echo.
echo STEP 2: Sync Capacitor
echo npm run mobile:sync
echo.
echo STEP 3: Open Android Studio
echo npm run mobile:open:android
echo.
echo STEP 4: Generate Signed Bundle
echo - In Android Studio: Build → Generate Signed Bundle/APK
echo - Choose "Android App Bundle"
echo - Create/Select keystore
echo - Build variant: release
echo.
echo STEP 5: Upload to Play Console
echo - Go to: https://play.google.com/console
echo - Create new app: "Fluxara"
echo - Upload AAB file
echo - Fill app details (see PLAY_STORE_DEPLOYMENT.md)
echo - Submit for review
echo.
echo 📱 APP ASSETS NEEDED:
echo.
echo - App icon: 512x512 PNG
echo - Feature graphic: 1024x500 PNG
echo - Screenshots: Phone (min 2), 7-inch tablet (min 2)
echo - Privacy Policy URL (see PRIVACY_POLICY.md)
echo.
echo 📚 DOCUMENTATION:
echo - PLAY_STORE_DEPLOYMENT.md: Complete deployment guide
echo - PRIVACY_POLICY.md: Privacy policy content
echo - APP_STORE_ASSETS.md: Asset requirements
echo.
echo Press any key to continue...
pause > nul