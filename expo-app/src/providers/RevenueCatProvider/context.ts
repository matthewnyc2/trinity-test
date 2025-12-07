import { createContext } from 'react';
import { RevenueCatContextType } from './types';

export const RevenueCatContext = createContext<RevenueCatContextType | undefined>(undefined);
