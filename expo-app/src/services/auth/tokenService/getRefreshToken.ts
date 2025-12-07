import { storage } from './storage';
import { REFRESH_KEY } from './constants';

export async function getRefreshToken() {
  return storage.getItem(REFRESH_KEY);
}
