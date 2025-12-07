/**
 * AuthProvider - Rebuilt from scratch
 * Uses Supabase Auth for email/password and @react-native-google-signin for native Google Sign-In
 */

import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  useCallback,
} from 'react';
import { useRouter, useSegments, useRootNavigationState } from 'expo-router';
import Constants from 'expo-constants';
import { GoogleSignin, statusCodes } from '@react-native-google-signin/google-signin';
import { supabase } from '../lib/supabase';
import { clearTokens, saveTokens } from '../services/auth/tokenService';
import { ProfileResponse } from '../types/api';
import * as onboardingService from '../services/onboardingService';

// Configure Google Sign-In
GoogleSignin.configure({
  webClientId: Constants?.expoConfig?.extra?.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID,
  iosClientId: Constants?.expoConfig?.extra?.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID,
  androidClientId: Constants?.expoConfig?.extra?.EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID,
  offlineAccess: true,
});

type AuthContextValue = {
  user: ProfileResponse | null;
  initializing: boolean;
  loading: boolean;
  onboarded: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (email: string, password: string, name?: string) => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
  completeOnboarding: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue>({
  user: null,
  initializing: true,
  loading: false,
  onboarded: false,
  login: async () => {},
  signup: async () => {},
  signInWithGoogle: async () => {},
  logout: async () => {},
  completeOnboarding: async () => {},
});

// Protected route hook
function useProtectedRoute(
  user: ProfileResponse | null,
  onboarded: boolean,
  initializing: boolean,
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

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<ProfileResponse | null>(null);
  const [initializing, setInitializing] = useState(true);
  const [loading, setLoading] = useState(false);
  const [onboarded, setOnboarded] = useState(false);

  useProtectedRoute(user, onboarded, initializing);

  // Handle session changes from Supabase
  const handleSession = useCallback(async (session: any) => {
    try {
      if (session) {
        await saveTokens(session.access_token, session.refresh_token);
        
        // Get user profile from Supabase
        const { data: { user: supaUser } } = await supabase.auth.getUser();
        if (supaUser) {
          const profile: ProfileResponse = {
            id: supaUser.id,
            email: supaUser.email || '',
            full_name: supaUser.user_metadata?.name || supaUser.user_metadata?.full_name || '',
            tier: 'free', // Default, can be fetched from backend if needed
          };
          setUser(profile);
          
          const hasOnboarded = await onboardingService.getOnboardingStatus(supaUser.id);
          setOnboarded(hasOnboarded);
        }
      } else {
        await clearTokens();
        setUser(null);
        setOnboarded(false);
      }
    } catch (error) {
      console.error('Error handling session:', error);
      await clearTokens();
      setUser(null);
      setOnboarded(false);
    }
  }, []);

  // Listen for auth state changes
  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        if (event === 'SIGNED_IN' || event === 'INITIAL_SESSION' || event === 'TOKEN_REFRESHED') {
          await handleSession(session);
        } else if (event === 'SIGNED_OUT') {
          await handleSession(null);
        }
        
        if (event === 'INITIAL_SESSION' || event === 'SIGNED_IN' || event === 'SIGNED_OUT') {
          setInitializing(false);
        }
      }
    );

    return () => subscription.unsubscribe();
  }, [handleSession]);

  // Email/Password Login
  const login = useCallback(async (email: string, password: string) => {
    setLoading(true);
    try {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  // Email/Password Signup
  const signup = useCallback(async (email: string, password: string, name?: string) => {
    setLoading(true);
    try {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { name },
        },
      });
      if (error) throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  // Native Google Sign-In
  const signInWithGoogle = useCallback(async () => {
    setLoading(true);
    try {
      // Check if Google Play Services are available (Android)
      await GoogleSignin.hasPlayServices();
      
      // Trigger native Google Sign-In
      const userInfo = await GoogleSignin.signIn();
      const idToken = userInfo.data?.idToken;
      
      if (!idToken) {
        throw new Error('No ID token received from Google');
      }
      
      // Sign in to Supabase with the Google ID token
      const { error } = await supabase.auth.signInWithIdToken({
        provider: 'google',
        token: idToken,
      });
      
      if (error) throw error;
    } catch (error: any) {
      if (error.code === statusCodes.SIGN_IN_CANCELLED) {
        console.log('User cancelled Google Sign-In');
      } else if (error.code === statusCodes.IN_PROGRESS) {
        console.log('Google Sign-In already in progress');
      } else if (error.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE) {
        console.error('Google Play Services not available');
        throw new Error('Google Play Services not available');
      } else {
        console.error('Google Sign-In error:', error);
        throw error;
      }
    } finally {
      setLoading(false);
    }
  }, []);

  // Logout
  const logout = useCallback(async () => {
    try {
      // Sign out from Google (just attempt, don't check status first)
      await GoogleSignin.signOut();
    } catch (e) {
      console.warn('Google sign out warning:', e);
    }
    
    // Sign out from Supabase
    const { error } = await supabase.auth.signOut();
    if (error) console.error('Logout error:', error);
    
    await clearTokens();
    setUser(null);
    setOnboarded(false);
  }, []);

  // Complete onboarding
  const completeOnboarding = useCallback(async () => {
    if (user) {
      await onboardingService.setOnboardingStatus(user.id);
      setOnboarded(true);
    }
  }, [user]);

  const value = useMemo(
    () => ({
      user,
      initializing,
      loading,
      onboarded,
      login,
      signup,
      signInWithGoogle,
      logout,
      completeOnboarding,
    }),
    [user, initializing, loading, onboarded, login, signup, signInWithGoogle, logout, completeOnboarding]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
