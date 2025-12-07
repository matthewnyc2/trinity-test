import { ProfileResponse } from '../../../types/api';

export function createProfileFromSupabaseUser(supaUser: any): ProfileResponse {
  return {
    id: supaUser.id,
    email: supaUser.email || '',
    full_name: supaUser.user_metadata?.name || supaUser.user_metadata?.full_name || '',
    tier: 'free',
  };
}
