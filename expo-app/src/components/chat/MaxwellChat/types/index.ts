export interface Message {
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export interface MailContext {
  mailType?: string;
  senderName?: string;
  senderOrg?: string;
  riskLevel?: string;
  riskScore?: number;
  summary?: string;
  details?: string;
  redFlags?: string[];
}

export interface MaxwellChatProps {
  mailContext?: MailContext | null;
  initialMessage?: string;
}
