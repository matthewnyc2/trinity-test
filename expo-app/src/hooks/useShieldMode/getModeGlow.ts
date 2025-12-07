import { ShieldMode } from './types';

export const getModeGlow = (mode: ShieldMode): string => {
  switch (mode) {
    case 'flirtshield':
      return '0 0 20px hsl(330 70% 60% / 0.3)';
    case 'lifeshield':
      return '0 0 20px hsl(200 70% 50% / 0.3)';
    default:
      return '0 0 20px hsl(358 90% 49% / 0.3)';
  }
};
