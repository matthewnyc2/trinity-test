import { request } from '../client';

/**
 * Sync user to backend after signup/login
 * Creates user record in backend database if it doesn't exist
 */
export async function syncUser(userId: string, email: string, name?: string): Promise<void> {
  try {
    await request('/users/sync', {
      method: 'POST',
      body: JSON.stringify({ user_id: userId, email, name }),
    });
  } catch (error) {
    // Non-fatal: user might already exist or backend sync is optional
    console.warn('User sync warning:', error);
  }
}
