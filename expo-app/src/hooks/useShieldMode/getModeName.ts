import { ShieldMode } from './types';

export const getModeName = (mode: ShieldMode): string => {
  switch (mode) {
    case 'flirtshield':
      return 'FlirtShield';
    case 'lifeshield':
      return 'LifeShield';
    default:
      return 'MailShield';
  }
};
