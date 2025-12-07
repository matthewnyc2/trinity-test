import { ResultsScreenType } from './types';

/**
 * Get icon name for result type.
 */
export function getResultIcon(screenType: ResultsScreenType): string {
  switch (screenType) {
    case 'ScamWarning':
      return 'close-circle';
    case 'SafeResult':
      return 'checkmark-circle';
    case 'UncertainResult':
      return 'help-circle';
    default:
      return 'information-circle';
  }
}
