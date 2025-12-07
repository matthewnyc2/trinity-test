import * as SecureStore from 'expo-secure-store';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';

const ACCESS_KEY = 'mailshield_access_token';
const REFRESH_KEY = 'mailshield_refresh_token';

// Platform-aware storage wrapper
const storage = {
  async setItem(key: string, value: string) {
    if (Platform.OS === 'web') {
      return AsyncStorage.setItem(key, value);
    }
    return SecureStore.setItemAsync(key, value);
  },

  async getItem(key: string) {
    if (Platform.OS === 'web') {
      return AsyncStorage.getItem(key);
    }
    return SecureStore.getItemAsync(key);
  },

  async removeItem(key: string) {
    if (Platform.OS === 'web') {
      return AsyncStorage.removeItem(key);
    }
    return SecureStore.deleteItemAsync(key);
  }
};

export async function saveTokens(accessToken: string, refreshToken?: string) {
  await storage.setItem(ACCESS_KEY, accessToken);
  if (refreshToken) {
    await storage.setItem(REFRESH_KEY, refreshToken);
  }
}

export async function getAccessToken() {
  return storage.getItem(ACCESS_KEY);
}

export async function getRefreshToken() {
  return storage.getItem(REFRESH_KEY);
}

export async function clearTokens() {
  await storage.removeItem(ACCESS_KEY);
  await storage.removeItem(REFRESH_KEY);
}

export async function isLoggedIn() {
  const token = await getAccessToken();
  return Boolean(token);
}
