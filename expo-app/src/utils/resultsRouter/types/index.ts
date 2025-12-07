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
