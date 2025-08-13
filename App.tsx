import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AppNavigator from './src/navigation/AppNavigator';

export default function App() {
  console.log('🏠 KENHOMES APP STARTAR! - Alla moduler implementerade');
  
  return (
    <SafeAreaProvider>
      <AppNavigator />
      <StatusBar style="light" backgroundColor="#1E3233" />
    </SafeAreaProvider>
  );
}