import { request } from '../client';
import { ProfileResponse } from './types';

/**
 * Get current user's profile from the backend
 */
export async function getProfile(): Promise<ProfileResponse> {
  return request('/users/profile');
}
