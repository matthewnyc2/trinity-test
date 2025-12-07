const API_BASE = process.env.EXPO_PUBLIC_API_BASE_URL;

export function requireApiBase() {
  if (!API_BASE) {
    throw new Error('EXPO_PUBLIC_API_BASE_URL is not set. Point it to your backend (e.g., http://localhost:4000).');
  }
}

export { API_BASE };
