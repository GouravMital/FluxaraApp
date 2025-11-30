#!/bin/bash

# Fluxara Mobile App Build Script
# This script helps build and deploy the Fluxara mobile app

echo "🚀 Fluxara Mobile App Build Script"
echo "=================================="

# Function to build and sync
build_and_sync() {
    echo "📦 Building React app..."
    npm run build
    
    echo "🔄 Syncing with Capacitor..."
    npx cap sync
    
    echo "✅ Build and sync completed!"
}

# Function to open Android Studio
open_android() {
    echo "📱 Opening Android project..."
    npx cap open android
}

# Function to open Xcode
open_ios() {
    echo "🍎 Opening iOS project..."
    npx cap open ios
}

# Function to run on Android device
run_android() {
    echo "🚀 Running on Android device..."
    npx cap run android
}

# Function to run on iOS device
run_ios() {
    echo "🚀 Running on iOS device..."
    npx cap run ios
}

# Main menu
echo "Select an option:"
echo "1. Build and Sync"
echo "2. Open Android Studio"
echo "3. Open Xcode"
echo "4. Run on Android Device"
echo "5. Run on iOS Device"
echo "6. Exit"

read -p "Enter your choice (1-6): " choice

case $choice in
    1)
        build_and_sync
        ;;
    2)
        open_android
        ;;
    3)
        open_ios
        ;;
    4)
        run_android
        ;;
    5)
        run_ios
        ;;
    6)
        echo "👋 Goodbye!"
        exit 0
        ;;
    *)
        echo "❌ Invalid choice. Please try again."
        ;;
esac