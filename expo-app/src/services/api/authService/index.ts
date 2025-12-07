/**
 * Auth Service - Simplified
 * Most auth is handled by Supabase client directly in AuthProvider.
 * This file is for backend-specific auth calls (profile sync, etc.)
 */

export { getProfile } from './getProfile';
export { syncUser } from './syncUser';
export * from './types';
