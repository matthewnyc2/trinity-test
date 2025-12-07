import { GoogleSignin, statusCodes } from '@react-native-google-signin/google-signin';
import { supabase } from '../../../lib/supabase';

export async function googleSignInAction(): Promise<void> {
  await GoogleSignin.hasPlayServices();
  const userInfo = await GoogleSignin.signIn();
  const idToken = userInfo.data?.idToken;
  
  if (!idToken) throw new Error('No ID token received from Google');
  
  const { error } = await supabase.auth.signInWithIdToken({
    provider: 'google',
    token: idToken,
  });
  
  if (error) throw error;
}

export function handleGoogleSignInError(error: any): void {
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
}
