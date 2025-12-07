import { isFieldEmpty } from './isFieldEmpty';

export function validateRequired(value: string, fieldName: string): { valid: boolean; error?: string } {
  if (isFieldEmpty(value)) {
    return { valid: false, error: `${fieldName} is required.` };
  }
  return { valid: true };
}
