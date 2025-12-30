import React, { useEffect } from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { useRouter, useSegments } from 'expo-router';
import { useAuth } from '@/hooks/use-auth';
import { useUserProfile } from '@/hooks/use-user-profile';

export function AuthWrapper({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, loading: authLoading } = useAuth();
  const { hasUsername, loading: profileLoading } = useUserProfile();
  const segments = useSegments();
  const router = useRouter();

  const loading = authLoading || profileLoading;

  useEffect(() => {
    if (loading) return;

    const inAuthGroup = segments[0] === 'sign-in' || segments[0] === 'sign-up' || segments[0] === 'username';
    const currentRoute = segments[0];

    if (!isAuthenticated) {
      // Not authenticated - go to sign-in
      if (currentRoute !== 'sign-in' && currentRoute !== 'sign-up') {
        router.replace('/sign-in');
      }
    } else {
      // User is authenticated
      if (hasUsername) {
        // User has profile - go to main app
        if (inAuthGroup) {
          router.replace('/(tabs)');
        }
      } else {
        // User doesn't have profile
        // Only show username screen if coming from sign-up flow
        // For sign-in, go directly to tabs
        if (currentRoute === 'username') {
          // Already on username screen, stay here
          return;
        } else if (currentRoute === 'sign-up') {
          // Just signed up - redirect to username screen
          router.replace('/username');
        } else {
          // Signing in or already authenticated - go to tabs (skip username screen)
          if (inAuthGroup) {
            router.replace('/(tabs)');
          }
        }
      }
    }
  }, [isAuthenticated, hasUsername, loading, segments]);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#FF6B35" />
      </View>
    );
  }

  return <>{children}</>;
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000',
  },
});

