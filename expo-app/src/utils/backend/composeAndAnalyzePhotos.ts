import { Platform } from 'react-native';
import { requireApiBase, API_BASE } from './config';
import type { Uploadable } from './types';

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
