import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ShieldModeState } from './types';
import { getModeColor } from './getModeColor';
import { getModeGlow } from './getModeGlow';
import { getModeName } from './getModeName';

export const useShieldMode = create<ShieldModeState>()(
  persist(
    (set, get) => ({
      mode: 'mailshield',
      setMode: (mode) => set({ mode }),
      getModeColor: () => getModeColor(get().mode),
      getModeGlow: () => getModeGlow(get().mode),
      getModeName: () => getModeName(get().mode),
    }),
    {
      name: 'shield-mode-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
