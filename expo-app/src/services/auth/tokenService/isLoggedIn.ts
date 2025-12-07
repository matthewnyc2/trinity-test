import { getAccessToken } from './getAccessToken';

export async function isLoggedIn() {
  const token = await getAccessToken();
  return Boolean(token);
}
