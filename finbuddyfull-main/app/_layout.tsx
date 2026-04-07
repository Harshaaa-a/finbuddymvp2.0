import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useFrameworkReady } from '@/hooks/useFrameworkReady';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import { AuthProvider } from '@/contexts/AuthContext';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  useFrameworkReady();

  const [fontsLoaded, fontError] = useFonts({
    'ProximaNova-Semibold': require('../assets/fonts/ProximaNova-Semibold.ttf'),
    'ProximaNova-Bold': require('../assets/fonts/ProximaNova-Bold.ttf'),
    'ProximaNova-Extrabold': require('../assets/fonts/ProximaNova-Extrabold.ttf'),
    'ProximaNova-Light': require('../assets/fonts/ProximaNova-Light.ttf'),
    'ProximaNova-Regular': require('../assets/fonts/ProximaNova-Regular.ttf'),
    'ProximaNova-Medium': require('../assets/fonts/ProximaNova-Medium.ttf'),
  });

  useEffect(() => {
    if (fontsLoaded || fontError) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded, fontError]);

  if (!fontsLoaded && !fontError) {
    return null;
  }

  return (
    <AuthProvider>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="onboarding" />
        <Stack.Screen name="auth" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="+not-found" />
      </Stack>
      <StatusBar style="auto" />
    </AuthProvider>
  );
}
