/**
 * Form validation utilities
 * Imported from MailShield validation patterns
 */

// ============================================================================
// PASSWORD VALIDATION
// ============================================================================

export interface PasswordStrengthResult {
  level: 'weak' | 'fair' | 'good' | 'strong';
  score: number;
  color: string;
  criteria: {
    hasLowerCase: boolean;
    hasUpperCase: boolean;
    hasNumbers: boolean;
    hasSpecialChar: boolean;
    isLongEnough: boolean;
    isVeryLong: boolean;
  };
}

export const validatePasswordStrength = (password: string): PasswordStrengthResult => {
  if (!password) {
    return {
      level: 'weak',
      score: 0,
      color: '#ef4444',
      criteria: {
        hasLowerCase: false,
        hasUpperCase: false,
        hasNumbers: false,
        hasSpecialChar: false,
        isLongEnough: false,
        isVeryLong: false,
      },
    };
  }

  let score = 0;
  const criteria = {
    hasLowerCase: /[a-z]/.test(password),
    hasUpperCase: /[A-Z]/.test(password),
    hasNumbers: /\d/.test(password),
    hasSpecialChar: /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password),
    isLongEnough: password.length >= 8,
    isVeryLong: password.length >= 12,
  };

  // Calculate score
  if (criteria.hasLowerCase) score += 1;
  if (criteria.hasUpperCase) score += 1;
  if (criteria.hasNumbers) score += 1;
  if (criteria.hasSpecialChar) score += 2;
  if (criteria.isLongEnough) score += 1;
  if (criteria.isVeryLong) score += 2;

  // Determine level and color
  let level: 'weak' | 'fair' | 'good' | 'strong' = 'weak';
  let color = '#ef4444'; // red

  if (score >= 6) {
    level = 'strong';
    color = '#22c55e'; // green
  } else if (score >= 4) {
    level = 'good';
    color = '#eab308'; // yellow
  } else if (score >= 2) {
    level = 'fair';
    color = '#f97316'; // orange
  }

  return { level, score, color, criteria };
};

/**
 * Validates if password meets minimum requirements
 * - Minimum 8 characters
 * - At least one uppercase letter
 * - At least one lowercase letter
 * - At least one number
 */
export const isPasswordValid = (password: string): { valid: boolean; error?: string } => {
  if (!password) {
    return { valid: false, error: 'Password is required.' };
  }

  if (password.length < 8) {
    return { valid: false, error: 'Password must be at least 8 characters.' };
  }

  if (!/[A-Z]/.test(password)) {
    return { valid: false, error: 'Password must include an uppercase letter.' };
  }

  if (!/[a-z]/.test(password)) {
    return { valid: false, error: 'Password must include a lowercase letter.' };
  }

  if (!/\d/.test(password)) {
    return { valid: false, error: 'Password must include a number.' };
  }

  return { valid: true };
};

// ============================================================================
// EMAIL VALIDATION
// ============================================================================

export const isEmailValid = (email: string): { valid: boolean; error?: string } => {
  if (!email) {
    return { valid: false, error: 'Email is required.' };
  }

  // Simple email validation regex
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(email)) {
    return { valid: false, error: 'Please enter a valid email address.' };
  }

  return { valid: true };
};

// ============================================================================
// GENERAL FIELD VALIDATION
// ============================================================================

export const isFieldEmpty = (value: string): boolean => {
  return !value || value.trim().length === 0;
};

export const validateRequired = (value: string, fieldName: string): { valid: boolean; error?: string } => {
  if (isFieldEmpty(value)) {
    return { valid: false, error: `${fieldName} is required.` };
  }
  return { valid: true };
};

// ============================================================================
// ERROR MESSAGE MAPPING
// ============================================================================

export enum ErrorType {
  NETWORK = 'network',
  AUTHENTICATION = 'authentication',
  VALIDATION = 'validation',
  PERMISSION = 'permission',
  UNKNOWN = 'unknown',
}

export interface ErrorDetails {
  code: string;
  userMessage: string;
  technicalMessage?: string;
}

export const categorizeError = (error: any): ErrorType => {
  if (error?.message?.includes('network') || error?.message?.includes('fetch')) {
    return ErrorType.NETWORK;
  }

  const status = error?.response?.status || error?.status;

  if (status === 401) {
    return ErrorType.AUTHENTICATION;
  }

  if (status === 400 || status === 422) {
    return ErrorType.VALIDATION;
  }

  if (status === 403) {
    return ErrorType.PERMISSION;
  }

  return ErrorType.UNKNOWN;
};

const errorCodeMap: Record<string, Omit<ErrorDetails, 'technicalMessage'>> = {
  // Authentication Errors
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

  // User/Account Errors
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

  // Validation Errors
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

  // Network Errors
  NETWORK_ERROR: {
    code: 'NETWORK_ERROR',
    userMessage: 'Network connection error. Please check your internet connection.',
  },
  ECONNABORTED: {
    code: 'ECONNABORTED',
    userMessage: 'Request timed out. Please try again.',
  },

  // Permission Errors
  HTTP_403: {
    code: 'HTTP_403',
    userMessage: 'You do not have permission to perform this action.',
  },

  // Unknown Error
  UNKNOWN_ERROR: {
    code: 'UNKNOWN_ERROR',
    userMessage: 'An unexpected error occurred. Please try again.',
  },
};

export const getUserErrorMessage = (error: any): ErrorDetails => {
  // Check if error already has a proper structure
  if (error?.code && error?.userMessage) {
    return error as ErrorDetails;
  }

  // Extract code from error
  const code = error?.code || error?.response?.status || error?.message || 'UNKNOWN_ERROR';

  // Check for exact code match
  if (errorCodeMap[code]) {
    return {
      ...errorCodeMap[code],
      technicalMessage: error?.message || error?.response?.data?.message,
    };
  }

  // Check for HTTP status code
  const httpCode = `HTTP_${error?.response?.status}`;
  if (error?.response?.status && errorCodeMap[httpCode]) {
    return {
      ...errorCodeMap[httpCode],
      technicalMessage: error?.response?.data?.message || error?.message,
    };
  }

  // Check if backend returned a message
  if (error?.response?.data?.message) {
    const message = error.response.data.message.toLowerCase();

    if (message.includes('invalid') && message.includes('credentials')) {
      return {
        ...errorCodeMap['INVALID_CREDENTIALS'],
        technicalMessage: error.response.data.message,
      };
    }
    if (message.includes('email') && (message.includes('taken') || message.includes('exist'))) {
      return {
        ...errorCodeMap['EMAIL_TAKEN'],
        technicalMessage: error.response.data.message,
      };
    }
    if (message.includes('validation') || message.includes('invalid')) {
      return {
        ...errorCodeMap['VALIDATION_ERROR'],
        technicalMessage: error.response.data.message,
      };
    }
  }

  // Check for network-related error messages
  if (error?.message) {
    const msg = error.message.toLowerCase();
    if (msg.includes('network') || msg.includes('connection')) {
      return {
        ...errorCodeMap['NETWORK_ERROR'],
        technicalMessage: error.message,
      };
    }
    if (msg.includes('timeout')) {
      return {
        ...errorCodeMap['ECONNABORTED'],
        technicalMessage: error.message,
      };
    }
  }

  // Default to unknown error
  return {
    ...errorCodeMap['UNKNOWN_ERROR'],
    technicalMessage: error?.message || error?.response?.data?.message || 'An unknown error occurred',
  };
};
