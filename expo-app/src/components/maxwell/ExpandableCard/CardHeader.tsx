import React from 'react';
import { View, Text, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { maxwellColors } from '../../../theme/maxwell';
import { styles } from './styles';

interface CardHeaderProps {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  subtitle?: string;
  chevronRotation: Animated.AnimatedAddition;
}

export function CardHeader({ icon, title, subtitle, chevronRotation }: CardHeaderProps) {
  return (
    <View style={styles.header}>
      <View style={styles.headerLeft}>
        <View style={styles.iconContainer}>
          <Ionicons name={icon} size={20} color={maxwellColors.secondaryTeal} />
        </View>
        <View style={styles.headerText}>
          <Text style={styles.title}>{title}</Text>
          {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
        </View>
      </View>
      
      <Animated.View style={{ transform: [{ rotate: chevronRotation }] }}>
        <Ionicons 
          name="chevron-forward" 
          size={20} 
          color={maxwellColors.textSecondary} 
        />
      </Animated.View>
    </View>
  );
}
