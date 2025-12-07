export function isPasswordValid(password: string): { valid: boolean; error?: string } {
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
}
