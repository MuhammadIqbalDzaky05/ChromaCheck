import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.chromacheck.app', // Saran: Ubah dari 'io.ionic.starter' agar unik di Play Store
  appName: 'ChromaCheck',
  webDir: 'www',
  plugins: {
    SplashScreen: {
      launchShowDuration: 3000, // Splash muncul selama 3 detik
      launchAutoHide: true,     // Otomatis hilang setelah durasi habis
      backgroundColor: "#ffffff", // Warna background splash (sesuaikan dengan tema game)
      androidScaleType: "CENTER_CROP",
      showSpinner: true,        // Menampilkan loading spinner (opsional)
      androidSpinnerStyle: "large",
      spinnerColor: "#3880ff"   // Warna spinner (biru Ionic)
    },
  },
};

export default config;