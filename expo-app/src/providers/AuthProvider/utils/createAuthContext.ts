import { createContext } from 'react';
import { AuthContextValue } from '../types/AuthContextValue';

export const AuthContext = createContext<AuthContextValue>({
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
