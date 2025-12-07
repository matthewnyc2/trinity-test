import { request } from '../client';

export async function getScanDetails(scanId: string) {
  return request(`/scan/details/${scanId}`);
}
