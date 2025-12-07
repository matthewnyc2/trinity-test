export type ScanVerdict = 'safe' | 'suspicious' | 'scam';

export interface ScanItem {
  id: string;
  title: string;
  sender: string;
  verdict: ScanVerdict;
  date: string;
}

export const scans: ScanItem[] = [
  { id: '1', title: 'Your package is waiting...', sender: 'delivery-notice@mail.com', verdict: 'scam', date: '2 hours ago' },
  { id: '2', title: 'Invoice #INV-2024-1234', sender: 'billing@company.com', verdict: 'safe', date: '5 hours ago' },
  { id: '3', title: 'Urgent: Account verification', sender: 'security@bank-alert.net', verdict: 'suspicious', date: 'Yesterday' },
  { id: '4', title: 'Your order has shipped', sender: 'orders@amazon.com', verdict: 'safe', date: '2 days ago' },
  { id: '5', title: "Congratulations! You've won...", sender: 'prize-claim@winner.org', verdict: 'scam', date: '3 days ago' },
  { id: '6', title: 'Password reset request', sender: 'noreply@github.com', verdict: 'safe', date: '4 days ago' },
  { id: '7', title: 'Your account will be suspended', sender: 'support@netflix-billing.com', verdict: 'scam', date: '5 days ago' },
  { id: '8', title: 'Meeting reminder', sender: 'calendar@google.com', verdict: 'safe', date: '1 week ago' },
];
