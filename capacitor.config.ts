import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.cryptotimes.learn',
  appName: 'Crypto Times',
  webDir: 'dist',
  plugins: {
    SystemBars: {
      // Edge-to-edge WebView; the UI pads itself with env(safe-area-inset-*).
      insetsHandling: 'css',
      initialViewportFitValueHint: 'cover',
      style: 'DARK',
    },
    SplashScreen: {
      // The app hides the splash itself once the first screen has rendered.
      launchAutoHide: false,
      backgroundColor: '#0B1220',
      showSpinner: false,
    },
  },
  android: {
    allowMixedContent: false,
  },
};

export default config;
