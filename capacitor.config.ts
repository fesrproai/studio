import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.hematogo.app',
  appName: 'HematoGO',
  webDir: 'out', // The directory where Next.js exports the static site
  server: {
    // This is needed for local development with hot-reload
    // For a production app, you would remove this or configure it differently
    url: 'http://192.168.1.100:9002', // IMPORTANT: Replace with your computer's local IP
    cleartext: true
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 2000,
      launchAutoHide: true,
      backgroundColor: "#ffffff",
      androidScaleType: "CENTER_CROP",
      splashFullScreen: true,
      splashImmersive: true,
    },
  },
};

export default config;
