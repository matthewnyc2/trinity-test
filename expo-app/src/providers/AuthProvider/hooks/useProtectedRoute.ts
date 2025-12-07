import { useEffect } from 'react';
import { useRouter, useSegments, useRootNavigationState } from 'expo-router';
import { ProfileResponse } from '../../../types/api';

export function useProtectedRoute(
  user: ProfileResponse | null,
  onboarded: boolean,
  initializing: boolean
) {
  const router = useRouter();
  const segments = useSegments();
  const navigationState = useRootNavigationState();

  useEffect(() => {
    if (!navigationState?.key || initializing) return;

    const inAuthGroup = segments[0] === '(auth)';
    const inOnboardingGroup = segments[0] === 'onboarding';

    if (!user && !inAuthGroup) {
      router.replace('/(auth)/login');
    } else if (user && !onboarded && !inOnboardingGroup) {
      router.replace('/onboarding/step1');
    } else if (user && onboarded && (inAuthGroup || inOnboardingGroup)) {
      router.replace('/(tabs)');
    }
  }, [user, onboarded, initializing, segments, navigationState, router]);
}
