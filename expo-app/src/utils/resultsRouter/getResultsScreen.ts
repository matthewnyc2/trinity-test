import { AnalysisResult, ResultsScreenType } from './types';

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
