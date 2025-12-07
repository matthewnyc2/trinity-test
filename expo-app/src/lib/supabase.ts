import 'react-native-url-polyfill/auto';
import { createClient } from '@supabase/supabase-js';
import { SUPABASE_URL, SUPABASE_ANON_KEY } from '../config/supabase';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    // Note: It's recommended to use a secure storage solution like
    // Expo's SecureStore for storing session data in a real app.
    // AsyncStorage is used here for simplicity.
    storage: require('@react-native-async-storage/async-storage').default,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true, // Enable for web OAuth flow
    flowType: 'pkce',
  },
});
