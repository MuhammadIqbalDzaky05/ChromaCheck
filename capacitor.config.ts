import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.chromacheck.app',
  appName: 'ChromaCheck',
  webDir: 'www',
  plugins: {
    SplashScreen: {
      launchShowDuration: 3000, 
      launchAutoHide: true,     
      backgroundColor: "#ffffffff", // 1. PERBAIKAN: Harus 8 karakter (RRGGBBAA) untuk Android
      androidScaleType: "CENTER_CROP",
      showSpinner: true,        
      androidSpinnerStyle: "large",
      spinnerColor: "#3880ff"   
    },
  },
};

export default config;