import { ProfileResponse } from '../../../types/api';

export type AuthContextValue = {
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
