# Fluxara Mobile App Setup Guide

This guide will help you build and run the Fluxara mobile app using Capacitor.

## Prerequisites

### For Android Development
- **Node.js** (v16 or higher)
- **Java Development Kit (JDK)** 11 or higher
- **Android Studio** (latest version)
- **Android SDK** with API level 21+ (Android 5.0+)

### For iOS Development (macOS only)
- **Xcode** 12 or higher
- **CocoaPods** (`sudo gem install cocoapods`)
- **iOS Simulator** or physical iOS device

## Installation

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Build the Web App**
   ```bash
   npm run build
   ```

3. **Sync with Capacitor**
   ```bash
   npm run mobile:sync
   ```

## Running the Mobile App

### Option 1: Using npm scripts
```bash
# Build and sync
npm run mobile:build

# Run on Android
npm run mobile:android

# Run on iOS (macOS only)
npm run mobile:ios
```

### Option 2: Using the build script
```bash
# Windows
mobile-build.bat

# macOS/Linux
./mobile-build.sh
```

### Option 3: Manual steps
```bash
# Build the web app
npm run build

# Sync with native platforms
npx cap sync

# Open in Android Studio
npx cap open android

# Open in Xcode (macOS only)
npx cap open ios
```

## Project Structure

```
android/          # Android project files
ios/              # iOS project files
src/              # React source code
public/           # Static assets
capacitor.config.ts # Capacitor configuration
mobile-config.json # Mobile app configuration
```

## Features

- **Cross-platform**: Works on both Android and iOS
- **Native functionality**: Access to device features
- **Offline capability**: Works without internet connection
- **Responsive design**: Adapts to different screen sizes
- **Native navigation**: Platform-specific navigation patterns

## Configuration

### App Information
- **App Name**: Fluxara
- **App ID**: com.fluxara.app
- **Version**: 1.0.0

### Capacitor Plugins Installed
- `@capacitor/app` - App lifecycle management
- `@capacitor/haptics` - Haptic feedback
- `@capacitor/keyboard` - Keyboard management
- `@capacitor/status-bar` - Status bar customization
- `@capacitor/splash-screen` - Splash screen management
- `@capacitor/toast` - Toast notifications

## Development Workflow

1. **Make changes** to the React code
2. **Build** the web app: `npm run build`
3. **Sync** with Capacitor: `npx cap sync`
4. **Test** on device/emulator
5. **Deploy** to app stores

## Testing

### Android Testing
1. Enable **Developer Options** on your device
2. Enable **USB Debugging**
3. Connect device via USB
4. Run `npm run mobile:android`

### iOS Testing (macOS only)
1. Open Xcode
2. Select your device/simulator
3. Run the project

## Deployment

### Android
1. Build release version in Android Studio
2. Generate signed APK/AAB
3. Upload to Google Play Console

### iOS (macOS only)
1. Configure app signing in Xcode
2. Archive the app
3. Upload to App Store Connect

## Troubleshooting

### Common Issues

1. **Build fails**: Make sure all dependencies are installed
2. **Sync fails**: Check that the web app builds successfully
3. **Android Studio won't open**: Check Android SDK path
4. **Xcode won't open**: Check that Xcode is properly installed

### Getting Help
- Check the [Capacitor documentation](https://capacitorjs.com/docs)
- Review the [troubleshooting guide](https://capacitorjs.com/docs/troubleshooting)
- Check our [GitHub repository](https://github.com/GouravMital/fluxara-routecopilot)

## License

MIT License - see LICENSE file for details