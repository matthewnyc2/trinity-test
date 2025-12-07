import { API_RETRY_COUNT } from '../../../config/api';
import { RequestOptions } from './types';
import { doRequest } from './doRequest';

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
