import { request } from './client';
import { ScanRequest, ScanResponse, ScanHistoryItem, ScanStatistics } from '../../types/api';

export async function analyzeScan(payload: ScanRequest): Promise<ScanResponse> {
  return request('/scan/analyze', { method: 'POST', body: JSON.stringify(payload) });
}

export async function getScanHistory(limit = 50): Promise<ScanHistoryItem[]> {
  return request(`/scan/history?limit=${limit}`);
}

export async function getScanDetails(scanId: string) {
  return request(`/scan/details/${scanId}`);
}

export async function deleteScan(scanId: string) {
  return request(`/scan/delete/${scanId}`, { method: 'DELETE' });
}

export async function getStatistics(): Promise<ScanStatistics> {
  return request('/scan/statistics');
}
