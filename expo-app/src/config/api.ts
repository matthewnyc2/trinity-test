export const API_BASE_URL = process.env.EXPO_PUBLIC_API_BASE_URL || 'http://localhost:8000/api';
export const API_TIMEOUT = Number(process.env.EXPO_PUBLIC_API_TIMEOUT || 15000);
export const API_RETRY_COUNT = Number(process.env.EXPO_PUBLIC_API_RETRY_COUNT || 1);
