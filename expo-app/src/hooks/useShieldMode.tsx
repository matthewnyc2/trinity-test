import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type ShieldMode = 'mailshield' | 'flirtshield' | 'lifeshield';

interface ShieldModeState {
  mode: ShieldMode;
  setMode: (mode: ShieldMode) => void;
  getModeColor: () => string;
  getModeGlow: () => string;
  getModeName: () => string;
}

export const useShieldMode = create<ShieldModeState>()(
  persist(
    (set, get) => ({
      mode: 'mailshield',
      setMode: (mode) => set({ mode }),
      getModeColor: () => {
        const mode = get().mode;
        switch (mode) {
          case 'flirtshield':
            return 'hsl(330 70% 60%)'; // Pink
          case 'lifeshield':
            return 'hsl(200 70% 50%)'; // Blue
          default:
            return 'hsl(358 90% 49%)'; // Red (primary)
        }
      },
      getModeGlow: () => {
        const mode = get().mode;
        switch (mode) {
          case 'flirtshield':
            return '0 0 20px hsl(330 70% 60% / 0.3)';
          case 'lifeshield':
            return '0 0 20px hsl(200 70% 50% / 0.3)';
          default:
            return '0 0 20px hsl(358 90% 49% / 0.3)';
        }
      },
      getModeName: () => {
        const mode = get().mode;
        switch (mode) {
          case 'flirtshield':
            return 'FlirtShield';
          case 'lifeshield':
            return 'LifeShield';
          default:
            return 'MailShield';
        }
      },
    }),
    {
      name: 'shield-mode-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type ShieldMode = 'mailshield' | 'flirtshield' | 'lifeshield';

interface ShieldModeState {
  mode: ShieldMode;
  setMode: (mode: ShieldMode) => void;
  getModeColor: () => string;
  getModeGlow: () => string;
  getModeName: () => string;
}

export const useShieldMode = create<ShieldModeState>()(
  persist(
    (set, get) => ({
      mode: 'mailshield',
      setMode: (mode) => set({ mode }),
      getModeColor: () => {
        const mode = get().mode;
        switch (mode) {
          case 'flirtshield':
            return 'hsl(330 70% 60%)'; // Pink
          case 'lifeshield':
            return 'hsl(200 70% 50%)'; // Blue
          default:
            return 'hsl(358 90% 49%)'; // Red (primary)
        }
      },
      getModeGlow: () => {
        const mode = get().mode;
        switch (mode) {
          case 'flirtshield':
            return '0 0 20px hsl(330 70% 60% / 0.3)';
          case 'lifeshield':
            return '0 0 20px hsl(200 70% 50% / 0.3)';
          default:
            return '0 0 20px hsl(358 90% 49% / 0.3)';
        }
      },
      getModeName: () => {
        const mode = get().mode;
        switch (mode) {
          case 'flirtshield':
            return 'FlirtShield';
          case 'lifeshield':
            return 'LifeShield';
          default:
            return 'MailShield';
        }
      },
    }),
    {
      name: 'shield-mode-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
