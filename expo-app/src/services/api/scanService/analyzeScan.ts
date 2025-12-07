import { request } from '../client';
import { ScanRequest, ScanResponse } from './types';

export async function analyzeScan(payload: ScanRequest): Promise<ScanResponse> {
  return request('/scan/analyze', { method: 'POST', body: JSON.stringify(payload) });
}
