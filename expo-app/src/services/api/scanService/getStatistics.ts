import { request } from '../client';
import { ScanStatistics } from './types';

export async function getStatistics(): Promise<ScanStatistics> {
  return request('/scan/statistics');
}
