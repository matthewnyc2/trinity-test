import { storage } from './storage';
import { ACCESS_KEY } from './constants';

export async function getAccessToken() {
  return storage.getItem(ACCESS_KEY);
}
