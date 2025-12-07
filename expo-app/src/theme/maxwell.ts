// Maxwell-specific theme colors based on MailShield design
export const maxwellColors = {
  // Backgrounds
  background: '#0A0E1A', // Deep navy/black
  cardBackground: 'rgba(26, 31, 46, 0.8)', // Dark translucent
  
  // Accents
  primaryRed: '#E91E3A', // Bright red for branding
  secondaryTeal: '#00D9A3', // Teal/cyan for success
  
  // Status colors
  safeGreen: '#00D9A3',
  warningYellow: '#FFB800',
  dangerRed: '#FF0033',
  
  // Text
  textPrimary: '#FFFFFF',
  textSecondary: '#B0B8C4',
  textMuted: '#6B7280',
  
  // UI Elements
  border: '#2A2F3E',
  borderActive: '#E91E3A',
  
  // Camera
  cameraGuide: '#E91E3A', // Red dotted border
  captureButton: '#E91E3A',
} as const;

export const maxwellSpacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
} as const;

export const maxwellRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  pill: 999,
} as const;

export const maxwellTypography = {
  // Score display
  scoreNumber: 68,
  scoreLabel: 12,
  
  // Headings
  h1: 24,
  h2: 20,
  h3: 18,
  
  // Body
  body: 15,
  bodySmall: 14,
  caption: 13,
  tiny: 11,
} as const;

export const maxwellAnimations = {
  cardExpand: 250,
  scoreReveal: 800,
  bounce: 150,
} as const;
