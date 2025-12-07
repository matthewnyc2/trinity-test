import { request } from '../client';

export async function deleteScan(scanId: string) {
  return request(`/scan/delete/${scanId}`, { method: 'DELETE' });
}
