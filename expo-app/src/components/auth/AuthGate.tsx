import React, { useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter, useSegments } from 'expo-router';
import { useAuth } from '../../providers/AuthProvider';

const ONBOARDING_KEY = 'onboarding_completed';
const onboardingKeyForUser = (userId: string) => `${ONBOARDING_KEY}:${userId}`;

// NOTE: Navigation logic is now handled in AuthProvider. Remove navigation from AuthGate to avoid conflicts.
export function AuthGate({ children }: { children: React.ReactNode }) {
  const { initializing } = useAuth();

  if (initializing) return null;

  return <>{children}</>;
}
