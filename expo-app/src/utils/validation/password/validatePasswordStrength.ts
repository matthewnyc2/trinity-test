import { PasswordStrengthResult } from './PasswordStrengthResult';

export function validatePasswordStrength(password: string): PasswordStrengthResult {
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

  if (criteria.hasLowerCase) score += 1;
  if (criteria.hasUpperCase) score += 1;
  if (criteria.hasNumbers) score += 1;
  if (criteria.hasSpecialChar) score += 2;
  if (criteria.isLongEnough) score += 1;
  if (criteria.isVeryLong) score += 2;

  let level: 'weak' | 'fair' | 'good' | 'strong' = 'weak';
  let color = '#ef4444';

  if (score >= 6) {
    level = 'strong';
    color = '#22c55e';
  } else if (score >= 4) {
    level = 'good';
    color = '#eab308';
  } else if (score >= 2) {
    level = 'fair';
    color = '#f97316';
  }

  return { level, score, color, criteria };
}
