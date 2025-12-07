import { API_BASE_URL, API_TIMEOUT, API_RETRY_COUNT } from '../../config/api';
import { getAccessToken } from '../auth/tokenService';
import { ApiError } from '../../types/api';

type RequestOptions = RequestInit & { timeoutMs?: number; retryCount?: number };

async function doRequest(path: string, options: RequestOptions = {}) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), options.timeoutMs || API_TIMEOUT);

  const token = await getAccessToken();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string>),
  };
  if (token) headers.Authorization = `Bearer ${token}`;

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers,
    signal: controller.signal,
  });
  clearTimeout(timeout);

  if (!response.ok) {
    let detail = '';
    try {
      const data = await response.json();
      detail = data?.detail || data?.error || '';
    } catch (_) {
      /* ignore */
    }
    const err: ApiError = {
      status: response.status,
      message: detail || response.statusText || `Request failed (${response.status})`,
      detail,
    };
    throw err;
  }

  const contentType = response.headers.get('content-type') || '';
  if (contentType.includes('application/json')) {
    return response.json();
  }
  return response.text();
}

export async function request(path: string, options: RequestOptions = {}) {
  const attempts = options.retryCount ?? API_RETRY_COUNT;
  let lastError: unknown;
  for (let i = 0; i <= attempts; i++) {
    try {
      return await doRequest(path, options);
    } catch (error) {
      lastError = error;
      if (i === attempts) break;
    }
  }
  throw lastError;
}
