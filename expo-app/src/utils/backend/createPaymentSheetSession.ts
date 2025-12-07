import { requireApiBase, API_BASE } from './config';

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
