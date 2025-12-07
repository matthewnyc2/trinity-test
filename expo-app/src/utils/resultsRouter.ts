/**
 * Results Router
 * 
 * Routes user to appropriate results screen based on analysis confidence and verdict.
 */

export type ResultsScreenType = 'ScamWarning' | 'SafeResult' | 'UncertainResult';

export interface AnalysisResult {
  is_scam: boolean;
  confidence: number;
  scam_type?: string | null;
  red_flags: string[];
  safe_indicators: string[];
  summary: string;
  recommended_action: string;
  display_data: {
    headline: string;
    details: string[];
    next_steps: string[];
  };
}

/**
 * Determine which results screen to show based on analysis.
 * 
 * Rules:
 * - High confidence (>0.7) + is_scam=true → ScamWarning (RED)
 * - High confidence (>0.7) + is_scam=false → SafeResult (GREEN)
 * - Low confidence (≤0.7) → UncertainResult (YELLOW)
 * 
 * @param result Analysis result from backend
 * @returns Screen name to navigate to
 */
export function getResultsScreen(result: AnalysisResult): ResultsScreenType {
  const { is_scam, confidence } = result;
  
  // High confidence scam detection
  if (confidence > 0.7 && is_scam) {
    return 'ScamWarning';
  }
  
  // High confidence safe detection
  if (confidence > 0.7 && !is_scam) {
    return 'SafeResult';
  }
  
  // Low confidence - uncertain
  return 'UncertainResult';
}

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
