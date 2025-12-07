import React from 'react';
import { Ionicons } from '@expo/vector-icons';

export interface ExpandableCardProps {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  subtitle?: string;
  preview?: string;
  children: React.ReactNode;
  defaultExpanded?: boolean;
}
