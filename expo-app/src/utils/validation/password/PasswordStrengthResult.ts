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
