import { storage } from './storage';
import { ACCESS_KEY, REFRESH_KEY } from './constants';

export async function clearTokens() {
  await storage.removeItem(ACCESS_KEY);
  await storage.removeItem(REFRESH_KEY);
}
