import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

// Capacitor initialization
import { Capacitor } from '@capacitor/core';
import { App as CapacitorApp } from '@capacitor/app';
import { SplashScreen } from '@capacitor/splash-screen';

// Hide splash screen when app is ready
if (Capacitor.isNativePlatform()) {
  SplashScreen.hide();
  
  // Handle app state changes
  CapacitorApp.addListener('appStateChange', ({ isActive }) => {
    console.log('App state changed. Is active?', isActive);
  });

  // Handle back button on Android
  CapacitorApp.addListener('backButton', ({ canGoBack }) => {
    if (!canGoBack) {
      CapacitorApp.exitApp();
    }
  });
}

createRoot(document.getElementById("root")!).render(<App />);
