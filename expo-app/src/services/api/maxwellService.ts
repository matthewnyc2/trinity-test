import { request } from './client';
import { MaxwellChatRequest, MaxwellChatResponse } from '../../types/api';

export async function sendMessage(payload: MaxwellChatRequest): Promise<MaxwellChatResponse> {
  return request('/maxwell/chat', { method: 'POST', body: JSON.stringify(payload) });
}
