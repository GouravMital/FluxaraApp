# Fluxara Play Store Deployment Guide

## 🚀 Complete Deployment Instructions

### Prerequisites

1. **Java Development Kit (JDK)**
   - Download and install JDK 11 or later
   - Verify installation: `java -version`

2. **Android Studio**
   - Download from: https://developer.android.com/studio
   - Install Android SDK and tools

3. **Google Play Console Account**
   - Sign up at: https://play.google.com/console
   - Pay $25 one-time developer fee
   - Complete account verification

### Step 1: Create Signing Keystore

```bash
# Navigate to your project directory
cd d:\Fluxara\fluxara-routecopilot

# Create keystore (run this in Command Prompt as Administrator)
keytool -genkey -v -keystore fluxara-release.keystore -alias fluxara-key -keyalg RSA -keysize 2048 -validity 10000
```

**Keystore Details:**
- Password: Create a secure password (save this!)
- Alias: fluxara-key
- Validity: 10000 days (~27 years)
- Fill in the requested information (name, organization, etc.)

### Step 2: Configure Android Build

1. **Copy keystore to Android project:**
   ```bash
   copy fluxara-release.keystore android\app\
   ```

2. **Create signing configuration:**
   Create file: `android/keystore.properties`
   ```properties
   storePassword=YOUR_KEYSTORE_PASSWORD
   keyPassword=YOUR_KEY_PASSWORD
   keyAlias=fluxara-key
   storeFile=fluxara-release.keystore
   ```

3. **Update Android build.gradle:**
   Edit: `android/app/build.gradle`
   
   Add before `android {`:
   ```gradle
   def keystoreProperties = new Properties()
   def keystorePropertiesFile = rootProject.file('keystore.properties')
   if (keystorePropertiesFile.exists()) {
       keystoreProperties.load(new FileInputStream(keystorePropertiesFile))
   }
   ```
   
   Replace `buildTypes` section with:
   ```gradle
   signingConfigs {
       release {
           if (project.hasProperty('storeFile')) {
               storeFile file(keystoreProperties['storeFile'])
               storePassword keystoreProperties['storePassword']
               keyAlias keystoreProperties['keyAlias']
               keyPassword keystoreProperties['keyPassword']
           }
       }
   }
   
   buildTypes {
       release {
           signingConfig signingConfigs.release
           minifyEnabled false
           proguardFiles getDefaultProguardFile('proguard-android.txt'), 'proguard-rules.pro'
       }
   }
   ```

### Step 3: Build Release Bundle

1. **Build production web app:**
   ```bash
   npm run build
   ```

2. **Sync Capacitor:**
   ```bash
   npm run mobile:sync
   ```

3. **Open Android Studio:**
   ```bash
   npm run mobile:open:android
   ```

4. **In Android Studio:**
   - Wait for project to sync
   - Go to **Build → Generate Signed Bundle/APK**
   - Choose **Android App Bundle**
   - Select your keystore (or create new)
   - Choose **release** build variant
   - Click **Finish**

5. **Find your AAB file:**
   Location: `android/app/build/outputs/bundle/release/app-release.aab`

### Step 4: Google Play Console Setup

1. **Create App Listing:**
   - Go to: https://play.google.com/console
   - Click **Create app**
   - App name: **Fluxara**
   - Default language: English
   - App type: Financial
   - Free app

2. **Required Information:**
   
   **App Details:**
   - Short description: "Smart financial planning and tax optimization"
   - Full description: (see APP_STORE_ASSETS.md)
   
   **Graphics:**
   - App icon: 512x512 PNG
   - Feature graphic: 1024x500 PNG
   - Screenshots: Minimum 2 phone, 2 tablet
   
   **Categorization:**
   - Category: Finance
   - Content rating: Everyone
   
   **Contact Details:**
   - Developer website: [Your website]
   - Email: [Your email]
   - Phone: [Optional]

3. **Content Rating:**
   - Complete content rating questionnaire
   - Expected rating: Everyone

4. **App Content:**
   - Privacy policy: (see PRIVACY_POLICY.md)
   - App access: No restrictions
   - Ads: No ads
   - Data safety: Complete questionnaire

### Step 5: Upload and Submit

1. **Upload AAB file:**
   - Go to **Release → Production**
   - Click **Create new release**
   - Upload your `app-release.aab` file
   - Fill in release notes

2. **Review and Rollout:**
   - Review all information
   - Check for any warnings/errors
   - Click **Start rollout to production**

### 🎯 App Information Summary

**App Name:** Fluxara  
**Package:** com.fluxara.app  
**Version:** 1.0.0  
**Category:** Finance  
**Content Rating:** Everyone  
**Price:** Free  

### 📱 Required Assets

**App Icon (512x512 PNG):**
- Use your existing logo from `public/logo.jpg`
- Ensure it follows Material Design guidelines

**Feature Graphic (1024x500 PNG):**
- Create a simple graphic with app name and tagline
- Use your app's color scheme (#0f172a, #3b82f6)

**Screenshots:**
- Phone: 1080x1920 (portrait)
- Tablet: 1280x800 (landscape)
- Show key features: Home, Taxism, Route Explorer

### 🚨 Important Notes

1. **Keystore Security:** Keep your keystore file and passwords secure!
2. **App Signing:** Google Play App Signing is enabled by default
3. **Review Time:** 2-7 days for initial review
4. **Updates:** Future updates will be faster (1-3 days)

### 📞 Support

If you encounter issues:
1. Check Android Studio build logs
2. Verify all prerequisites are installed
3. Review Google Play Console policies
4. Contact Google Play Console support

---

**Ready to deploy? Follow these steps in order and your Fluxara app will be live on the Google Play Store!**