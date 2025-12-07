// Enhanced Design System - Premium Security Aesthetic
// Trinity Scaffold / MailShield

export const colors = {
  // Primary - Vibrant, trustworthy blue
  primary: '#0F7FFF',           // Vibrant blue
  primaryDark: '#0557C8',       // Deep blue
  primaryLight: '#E0EFFF',      // Light blue
  
  // Backgrounds - Deep navy with layered depth
  background: '#0A0E27',        // Deep midnight
  surface: '#0F1628',           // Elevated surface
  surfaceElevated: '#151D37',   // Premium elevated
  surfaceAccent: '#1A2551',     // Depth context
  
  // Text colors - Refined for reduced eye strain
  text: '#F8FAFC',              // Soft white
  textSecondary: '#CBD5E1',     // Readable secondary
  muted: '#64748B',             // Sophisticated grey
  
  // Borders & dividers
  border: '#1E293B',            // Subtle border
  borderLight: '#334155',       // Light border
  
  // Semantic colors - Enhanced
  success: '#00D084',           // Fresh, confident green
  successDark: '#00A066',       // Deeper green
  warning: '#FF8F1C',           // Warm orange
  warningDark: '#FF7D1C',       // Deeper orange
  error: '#FF3B3B',             // Clear red
  errorDark: '#E82828',         // Deeper red
  
  // Legacy aliases for compatibility
  accent: '#00D084',            // Alias for success
} as const;

// Computed color variants with transparency for glass morphism
export const colorAlpha = {
  primaryLight: 'rgba(15, 127, 255, 0.15)',
  primaryBorder: 'rgba(15, 127, 255, 0.3)',
  primaryGlow: 'rgba(15, 127, 255, 0.2)',
  
  successLight: 'rgba(0, 208, 132, 0.15)',
  successBorder: 'rgba(0, 208, 132, 0.3)',
  successGlow: 'rgba(0, 208, 132, 0.2)',
  
  warningLight: 'rgba(255, 143, 28, 0.15)',
  warningBorder: 'rgba(255, 143, 28, 0.3)',
  warningGlow: 'rgba(255, 143, 28, 0.2)',
  
  errorLight: 'rgba(255, 59, 59, 0.15)',
  errorBorder: 'rgba(255, 59, 59, 0.3)',
  errorGlow: 'rgba(255, 59, 59, 0.2)',
  
  glassDark: 'rgba(15, 22, 40, 0.4)',
  glassLight: 'rgba(15, 22, 40, 0.6)',
} as const;

// Gradient definitions
export const gradients = {
  trust: ['#0557C8', '#0F7FFF'],        // Navy to Cyan
  success: ['#00A066', '#00D084'],      // Teal to Green
  warning: ['#FF7D1C', '#FF8F1C'],      // Orange gradient
  error: ['#E82828', '#FF3B3B'],        // Red gradient
  glow: 'radial-gradient(circle, rgba(15, 127, 255, 0.3), transparent)',
} as const;

// Enhanced shadow definitions
export const shadows = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.5,
    shadowRadius: 4,
    elevation: 2,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 4,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.35,
    shadowRadius: 24,
    elevation: 6,
  },
  glow: {
    shadowColor: '#0F7FFF',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 4,
  },
  errorGlow: {
    shadowColor: '#FF3B3B',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 4,
  },
} as const;

// Spacing scale
export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
  xxxl: 48,
} as const;

// Border radius
export const radius = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  pill: 999,
} as const;

// Typography - Refined hierarchy
export const typography = {
  h1: { size: 32, weight: '700' as const, lineHeight: 1.2 },
  h2: { size: 24, weight: '600' as const, lineHeight: 1.3 },
  h3: { size: 20, weight: '600' as const, lineHeight: 1.3 },
  h4: { size: 16, weight: '600' as const, lineHeight: 1.3 },
  body: { size: 14, weight: '400' as const, lineHeight: 1.5 },
  bodySmall: { size: 13, weight: '400' as const, lineHeight: 1.4 },
  caption: { size: 12, weight: '400' as const, lineHeight: 1.4 },
  button: { size: 14, weight: '600' as const, lineHeight: 1.2 },
  label: { size: 13, weight: '500' as const, lineHeight: 1.3 },
} as const;

// Animation timing
export const animation = {
  fast: 150,
  base: 300,
  slow: 500,
  slowest: 800,
} as const;

// Easing functions
export const easing = {
  ease: 'cubic-bezier(0.4, 0, 0.2, 1)',
  easeIn: 'cubic-bezier(0.4, 0, 1, 1)',
  easeOut: 'cubic-bezier(0, 0, 0.2, 1)',
  easeInOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
  spring: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
} as const;
