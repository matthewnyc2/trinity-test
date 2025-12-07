import { storage } from './storage';
import { ACCESS_KEY, REFRESH_KEY } from './constants';

export async function saveTokens(accessToken: string, refreshToken?: string) {
  await storage.setItem(ACCESS_KEY, accessToken);
  if (refreshToken) {
    await storage.setItem(REFRESH_KEY, refreshToken);
  }
}
