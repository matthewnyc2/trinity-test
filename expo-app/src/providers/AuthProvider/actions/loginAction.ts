import { supabase } from '../../../lib/supabase';

export async function loginAction(email: string, password: string): Promise<void> {
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw error;
}
