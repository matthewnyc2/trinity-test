import { request } from '../client';
import { ScanHistoryItem } from './types';

export async function getScanHistory(limit = 50): Promise<ScanHistoryItem[]> {
  return request(`/scan/history?limit=${limit}`);
}
