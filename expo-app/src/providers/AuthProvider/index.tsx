import React, { useState, useCallback, useEffect, useMemo } from 'react';
import { supabase } from '../../lib/supabase';
import { saveTokens, clearTokens } from '../../services/auth/tokenService';
import { ProfileResponse } from '../../types/api';
import * as onboardingService from '../../services/onboardingService';
import { configureGoogleSignIn } from './config/googleSignInConfig';
import { AuthContext } from './utils/createAuthContext';
import { createProfileFromSupabaseUser } from './utils/createProfileFromSupabaseUser';
import { useProtectedRoute } from './hooks/useProtectedRoute';
import { loginAction } from './actions/loginAction';
import { signupAction } from './actions/signupAction';
import { googleSignInAction, handleGoogleSignInError } from './actions/googleSignInAction';
import { logoutAction } from './actions/logoutAction';

configureGoogleSignIn();

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<ProfileResponse | null>(null);
  const [initializing, setInitializing] = useState(true);
  const [loading, setLoading] = useState(false);
  const [onboarded, setOnboarded] = useState(false);

  useProtectedRoute(user, onboarded, initializing);

  const handleSession = useCallback(async (session: any) => {
    try {
      if (session) {
        await saveTokens(session.access_token, session.refresh_token);
        const { data: { user: supaUser } } = await supabase.auth.getUser();
        if (supaUser) {
          setUser(createProfileFromSupabaseUser(supaUser));
          setOnboarded(await onboardingService.getOnboardingStatus(supaUser.id));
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

  const login = useCallback(async (email: string, password: string) => {
    setLoading(true);
    try {
      await loginAction(email, password);
    } finally {
      setLoading(false);
    }
  }, []);

  const signup = useCallback(async (email: string, password: string, name?: string) => {
    setLoading(true);
    try {
      await signupAction(email, password, name);
    } finally {
      setLoading(false);
    }
  }, []);

  const signInWithGoogle = useCallback(async () => {
    setLoading(true);
    try {
      await googleSignInAction();
    } catch (error: any) {
      handleGoogleSignInError(error);
    } finally {
      setLoading(false);
    }
  }, []);

  const logout = useCallback(async () => {
    await logoutAction();
    setUser(null);
    setOnboarded(false);
  }, []);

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

export { useAuth } from './hooks/useAuth';
