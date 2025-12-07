import { supabase } from '../../../lib/supabase';

export async function signupAction(
  email: string,
  password: string,
  name?: string
): Promise<void> {
  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: { data: { name } },
  });
  if (error) throw error;
}
