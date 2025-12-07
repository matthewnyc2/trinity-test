import { ErrorDetails } from './ErrorDetails';
import { errorCodeMap } from './errorCodeMap';

export function getUserErrorMessage(error: any): ErrorDetails {
  if (error?.code && error?.userMessage) {
    return error as ErrorDetails;
  }

  const code = error?.code || error?.response?.status || error?.message || 'UNKNOWN_ERROR';

  if (errorCodeMap[code]) {
    return {
      ...errorCodeMap[code],
      technicalMessage: error?.message || error?.response?.data?.message,
    };
  }

  const httpCode = `HTTP_${error?.response?.status}`;
  if (error?.response?.status && errorCodeMap[httpCode]) {
    return {
      ...errorCodeMap[httpCode],
      technicalMessage: error?.response?.data?.message || error?.message,
    };
  }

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

  return {
    ...errorCodeMap['UNKNOWN_ERROR'],
    technicalMessage: error?.message || error?.response?.data?.message || 'An unknown error occurred',
  };
}
