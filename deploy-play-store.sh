#!/bin/bash

# Fluxara Play Store Deployment Script
# This script guides you through deploying Fluxara to Google Play Store

echo "🚀 Fluxara Play Store Deployment Script"
echo "======================================="
echo ""
echo "This script will guide you through deploying Fluxara to the Google Play Store."
echo ""

# Function to check if Android Studio is available
check_android_studio() {
    if command -v android-studio &> /dev/null; then
        echo "✅ Android Studio detected"
        return 0
    else
        echo "❌ Android Studio not found in PATH"
        return 1
    fi
}

# Function to build release bundle
build_release_bundle() {
    echo ""
    echo "📦 Building Release Bundle"
    echo "=========================="
    echo ""
    echo "Steps to build signed release bundle:"
    echo "1. Open Android Studio: npm run mobile:open:android"
    echo "2. In Android Studio: Build → Generate Signed Bundle/APK"
    echo "3. Choose 'Android App Bundle' (recommended)"
    echo "4. Create new keystore or select existing"
    echo "5. Configure signing settings:"
    echo "   - Key store path: [Create new or select existing]"
    echo "   - Key store password: [Your secure password]"
    echo "   - Key alias: fluxara-key"
    echo "   - Key password: [Your secure password]"
    echo "6. Select 'release' build variant"
    echo "7. Click 'Finish' to generate AAB file"
    echo ""
    echo "The AAB file will be generated at:"
    echo "android/app/build/outputs/bundle/release/app-release.aab"
    echo ""
}

# Function to create keystore
create_keystore() {
    echo ""
    echo "🔑 Creating Keystore (if needed)"
    echo "================================"
    echo ""
    echo "If you need to create a new keystore, run this command:"
    echo ""
    echo "keytool -genkey -v -keystore fluxara-release.keystore -alias fluxara-key -keyalg RSA -keysize 2048 -validity 10000"
    echo ""
    echo "Remember to:"
    echo "- Store the keystore file securely"
    echo "- Keep passwords safe and backed up"
    echo "- Never commit keystore to version control"
    echo "- Add keystore to .gitignore"
    echo ""
}

# Function to setup play console
setup_play_console() {
    echo ""
    echo "🎯 Google Play Console Setup"
    echo "============================="
    echo ""
    echo "1. Go to: https://play.google.com/console"
    echo "2. Create developer account ($25 one-time fee)"
    echo "3. Complete identity verification"
    echo "4. Click 'Create app' button"
    echo "5. Fill in app details:"
    echo "   App name: Fluxara"
    echo "   Default language: English (United States)"
    echo "   App type: Financial"
    echo "   Free/Paid: Free"
    echo ""
}

# Function to fill app content
fill_app_content() {
    echo ""
    echo "📝 App Content Information"
    echo "=========================="
    echo ""
    echo "Copy this information to Play Console:"
    echo ""
    echo "SHORT DESCRIPTION:"
    echo "AI-Powered Financial Navigation Platform for tax optimization"
    echo ""
    echo "FULL DESCRIPTION:"
    echo "Fluxara is your intelligent financial companion that helps navigate the complex world of wealth management and tax optimization. Our AI-driven platform provides personalized tax strategies, comprehensive financial analysis, and actionable insights to help you make informed financial decisions."
    echo ""
    echo "KEY FEATURES:"
    echo "• AI-Powered Tax Optimization"
    echo "• Comprehensive Financial Analysis"
    echo "• PDF Report Generation"
    echo "• Multi-Jurisdiction Support"
    echo "• Wealth Preservation Strategies"
    echo "• User-Friendly Interface"
    echo ""
}

# Function to upload and submit
upload_and_submit() {
    echo ""
    echo "📤 Upload and Submit"
    echo "==================="
    echo ""
    echo "1. In Play Console, go to 'Release' section"
    echo "2. Click 'Create new release'"
    echo "3. Upload your AAB file (app-release.aab)"
    echo "4. Fill in release notes:"
    echo "   - Initial release of Fluxara"
    echo "   - AI-powered financial analysis"
    echo "   - Tax optimization features"
    echo "   - PDF report generation"
    echo "5. Review and submit for review"
    echo ""
    echo "Review time: 3-7 days for new apps"
    echo ""
}

# Function to create privacy policy
show_privacy_policy() {
    echo ""
    echo "🔒 Privacy Policy"
    echo "================="
    echo ""
    echo "Privacy Policy is available at: PRIVACY_POLICY.md"
    echo "You need to host this online and provide URL in Play Console."
    echo ""
    echo "Options for hosting:"
    echo "1. GitHub Pages (free)"
    echo "2. Netlify (free)"
    echo "3. Your own website"
    echo ""
}

# Main menu
show_menu() {
    echo ""
    echo "Choose an option:"
    echo "1. Check Prerequisites"
    echo "2. Create Keystore"
    echo "3. Build Release Bundle"
    echo "4. Setup Play Console"
    echo "5. Fill App Content"
    echo "6. Privacy Policy Info"
    echo "7. Upload and Submit"
    echo "8. Complete Deployment Guide"
    echo "9. Exit"
    echo ""
}

# Complete deployment guide
complete_guide() {
    echo ""
    echo "📚 COMPLETE DEPLOYMENT GUIDE"
    echo "============================="
    echo ""
    echo "STEP 1: Prerequisites"
    echo "- Android Studio installed"
    echo "- Google Play Console account ($25)"
    echo "- Keystore for app signing"
    echo ""
    echo "STEP 2: Build Release Bundle"
    echo "- npm run mobile:open:android"
    echo "- Build → Generate Signed Bundle/APK"
    echo "- Choose Android App Bundle"
    echo "- Create/select keystore"
    echo "- Generate AAB file"
    echo ""
    echo "STEP 3: Play Console Setup"
    echo "- Create app listing"
    echo "- Fill app content (use provided templates)"
    echo "- Upload screenshots and assets"
    echo "- Set privacy policy URL"
    echo ""
    echo "STEP 4: Upload and Submit"
    echo "- Upload AAB file"
    echo "- Fill release notes"
    echo "- Submit for review"
    echo ""
    echo "STEP 5: Wait for Review"
    echo "- Review time: 3-7 days"
    echo "- Monitor email for updates"
    echo "- Respond to any feedback"
    echo ""
}

# Main execution
echo "Starting Fluxara Play Store deployment process..."

while true; do
    show_menu
    read -p "Enter your choice (1-9): " choice
    
    case $choice in
        1)
            echo "Checking prerequisites..."
            check_android_studio
            echo "Also needed:"
            echo "- Google Play Console account ($25)"
            echo "- Keystore for app signing"
            echo "- Privacy policy URL"
            ;;
        2)
            create_keystore
            ;;
        3)
            build_release_bundle
            ;;
        4)
            setup_play_console
            ;;
        5)
            fill_app_content
            ;;
        6)
            show_privacy_policy
            ;;
        7)
            upload_and_submit
            ;;
        8)
            complete_guide
            ;;
        9)
            echo "👋 Good luck with your deployment!"
            echo "Remember: Review time is typically 3-7 days."
            exit 0
            ;;
        *)
            echo "❌ Invalid choice. Please try again."
            ;;
    esac
done