export type ApiError = {
  status: number;
  message: string;
  detail?: string;
};

export type LoginRequest = { email: string; password: string };
export type LoginResponse = {
  access_token: string;
  refresh_token: string;
  user_id: string;
  email: string;
  tier?: string;
};

export type SignupRequest = { email: string; password: string; name?: string };
export type SignupResponse = {
  user_id: string;
  email: string;
  message: string;
};

export type ProfileResponse = {
  id: string;
  email: string;
  full_name?: string;
  tier?: string;
  created_at?: string;
  preferences?: Record<string, unknown>;
};

export type ScanRequest = { image_base64: string; image_url?: string | null };
export type ScamIndicator = {
  type: string;
  severity: string;
  description: string;
  text_snippet?: string;
};
export type ScanResponse = {
  scan_id: string;
  verdict: string;
  confidence: number;
  indicators: ScamIndicator[];
  explanation: string;
  recommendation: string;
};

export type ScanHistoryItem = {
  id: string;
  created_at: string;
  verdict: string;
  confidence: number;
  explanation: string;
};

export type ScanStatistics = {
  total_scans: number;
  scams_detected: number;
  suspicious_count: number;
  legitimate_count: number;
  detection_rate: number;
};

export type MaxwellChatRequest = {
  messages: { role: string; content: string }[];
  conversation_id?: string;
  mailContext?: Record<string, unknown> | null;
};

export type MaxwellChatResponse = {
  content: string;
  conversation_id?: string | null;
};
