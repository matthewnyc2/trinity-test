import { useContext } from 'react';
import { AuthContext } from '../utils/createAuthContext';

export function useAuth() {
  return useContext(AuthContext);
}
