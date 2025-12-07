import { ErrorType } from './ErrorType';

export function categorizeError(error: any): ErrorType {
  if (error?.message?.includes('network') || error?.message?.includes('fetch')) {
    return ErrorType.NETWORK;
  }

  const status = error?.response?.status || error?.status;

  if (status === 401) return ErrorType.AUTHENTICATION;
  if (status === 400 || status === 422) return ErrorType.VALIDATION;
  if (status === 403) return ErrorType.PERMISSION;

  return ErrorType.UNKNOWN;
}
