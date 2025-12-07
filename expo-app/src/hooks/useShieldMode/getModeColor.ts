import { ShieldMode } from './types';

export const getModeColor = (mode: ShieldMode): string => {
  switch (mode) {
    case 'flirtshield':
      return 'hsl(330 70% 60%)'; // Pink
    case 'lifeshield':
      return 'hsl(200 70% 50%)'; // Blue
    default:
      return 'hsl(358 90% 49%)'; // Red (primary)
  }
};
