import { Platform } from 'react-native';

const API_BASE = process.env.EXPO_PUBLIC_API_BASE_URL;

function requireApiBase() {
  if (!API_BASE) {
    throw new Error('EXPO_PUBLIC_API_BASE_URL is not set. Point it to your backend (e.g., http://localhost:4000).');
  }
}

export type Uploadable = { uri: string; name?: string; type?: string };

export async function createPaymentSheetSession(params: { email?: string; userId?: string; priceId?: string }) {
  requireApiBase();
  const res = await fetch(`${API_BASE}/stripe/intent`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(params),
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Stripe intent failed: ${res.status} ${text}`);
  }
  return res.json();
}

export async function composeAndAnalyzePhotos(params: {
  photos: Uploadable[];
  userPrompt?: string;
  systemPrompt?: string;
}) {
  requireApiBase();
  const form = new FormData();
  params.photos.forEach((file, idx) => {
    const name = file.name || `photo-${idx + 1}.jpg`;
    const type = file.type || 'image/jpeg';
    form.append('photos', {
      // @ts-expect-error RN FormData file shape
      uri: file.uri,
      name,
      type,
    });
  });
  if (params.userPrompt) form.append('userPrompt', params.userPrompt);
  if (params.systemPrompt) form.append('systemPrompt', params.systemPrompt);

  const res = await fetch(`${API_BASE}/photos/compose-analyze`, {
    method: 'POST',
    headers: {
      ...(Platform.OS === 'web' ? {} : { Accept: 'application/json' }),
    },
    body: form,
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Photo analysis failed: ${res.status} ${text}`);
  }
  return res.json();
}
