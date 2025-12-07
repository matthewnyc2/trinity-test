import { ResultsScreenType } from './types';

/**
 * Get primary color for result type.
 */
export function getResultColor(screenType: ResultsScreenType): string {
  switch (screenType) {
    case 'ScamWarning':
      return '#FF0033'; // Danger red
    case 'SafeResult':
      return '#00D9A3'; // Safe green
    case 'UncertainResult':
      return '#FFB800'; // Warning yellow
    default:
      return '#00D9A3';
  }
}
