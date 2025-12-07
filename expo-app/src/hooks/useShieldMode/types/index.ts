export type ShieldMode = 'mailshield' | 'flirtshield' | 'lifeshield';

export interface ShieldModeState {
  mode: ShieldMode;
  setMode: (mode: ShieldMode) => void;
  getModeColor: () => string;
  getModeGlow: () => string;
  getModeName: () => string;
}
