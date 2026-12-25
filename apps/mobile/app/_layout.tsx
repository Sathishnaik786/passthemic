import type { ComponentType } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider } from '../src/context/AuthContext';

const StackNav = Stack as unknown as ComponentType<Record<string, unknown>> & {
  Screen: ComponentType<Record<string, unknown>>;
};

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <StatusBar style="dark" />
        <StackNav
          screenOptions={{
            headerStyle: { backgroundColor: '#281039' },
            headerTintColor: '#FFFFFF',
          }}
        >
          <StackNav.Screen name="(tabs)" options={{ headerShown: false }} />
          <StackNav.Screen name="reels" options={{ headerShown: false }} />
          <StackNav.Screen name="login" options={{ title: 'Sign In' }} />
          <StackNav.Screen name="register" options={{ title: 'Create Account' }} />
          <StackNav.Screen name="submit-story" options={{ title: 'Submit Your Story' }} />
          <StackNav.Screen name="search" options={{ title: 'Search' }} />
          <StackNav.Screen name="saved" options={{ title: 'Saved Stories' }} />
        </StackNav>
      </AuthProvider>
    </SafeAreaProvider>
  );
}
