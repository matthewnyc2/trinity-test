import { ErrorDetails } from './ErrorDetails';

export const errorCodeMap: Record<string, Omit<ErrorDetails, 'technicalMessage'>> = {
  INVALID_CREDENTIALS: {
    code: 'INVALID_CREDENTIALS',
    userMessage: 'Email or password is incorrect.',
  },
  INVALID_TOKEN: {
    code: 'INVALID_TOKEN',
    userMessage: 'Your session has expired. Please log in again.',
  },
  TOKEN_EXPIRED: {
    code: 'TOKEN_EXPIRED',
    userMessage: 'Your session has expired. Please log in again.',
  },
  UNAUTHORIZED: {
    code: 'UNAUTHORIZED',
    userMessage: 'You are not authorized to perform this action.',
  },
  HTTP_401: {
    code: 'HTTP_401',
    userMessage: 'Authentication failed. Please log in again.',
  },
  EMAIL_TAKEN: {
    code: 'EMAIL_TAKEN',
    userMessage: 'This email is already registered. Please use another email or log in.',
  },
  USER_NOT_FOUND: {
    code: 'USER_NOT_FOUND',
    userMessage: 'User account not found.',
  },
  INVALID_EMAIL: {
    code: 'INVALID_EMAIL',
    userMessage: 'Please enter a valid email address.',
  },
  WEAK_PASSWORD: {
    code: 'WEAK_PASSWORD',
    userMessage: 'Password must be at least 8 characters and include uppercase, lowercase, and numbers.',
  },
  VALIDATION_ERROR: {
    code: 'VALIDATION_ERROR',
    userMessage: 'Please check your input and try again.',
  },
  REQUIRED_FIELD: {
    code: 'REQUIRED_FIELD',
    userMessage: 'Please fill in all required fields.',
  },
  HTTP_400: {
    code: 'HTTP_400',
    userMessage: 'Invalid request. Please check your input and try again.',
  },
  HTTP_422: {
    code: 'HTTP_422',
    userMessage: 'Please check your input and try again.',
  },
  NETWORK_ERROR: {
    code: 'NETWORK_ERROR',
    userMessage: 'Network connection error. Please check your internet connection.',
  },
  ECONNABORTED: {
    code: 'ECONNABORTED',
    userMessage: 'Request timed out. Please try again.',
  },
  HTTP_403: {
    code: 'HTTP_403',
    userMessage: 'You do not have permission to perform this action.',
  },
  UNKNOWN_ERROR: {
    code: 'UNKNOWN_ERROR',
    userMessage: 'An unexpected error occurred. Please try again.',
  },
};
