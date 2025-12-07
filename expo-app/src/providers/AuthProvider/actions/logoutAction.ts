import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { supabase } from '../../../lib/supabase';
import { clearTokens } from '../../../services/auth/tokenService';

export async function logoutAction(): Promise<void> {
  try {
    await GoogleSignin.signOut();
  } catch (e) {
    console.warn('Google sign out warning:', e);
  }
  
  const { error } = await supabase.auth.signOut();
  if (error) console.error('Logout error:', error);
  
  await clearTokens();
}
