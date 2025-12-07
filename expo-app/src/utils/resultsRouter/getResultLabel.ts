import { ResultsScreenType } from './types';

/**
 * Get user-friendly label for result type.
 */
export function getResultLabel(screenType: ResultsScreenType): string {
  switch (screenType) {
    case 'ScamWarning':
      return 'SCAM DETECTED';
    case 'SafeResult':
      return 'SAFE';
    case 'UncertainResult':
      return 'UNCERTAIN';
    default:
      return 'RESULTS';
  }
}
