import React from 'react';
import { View } from 'react-native';
import { styles } from './styles';

interface CardContentProps {
  children: React.ReactNode;
}

export function CardContent({ children }: CardContentProps) {
  return (
    <View style={styles.contentContainer}>
      <View style={styles.divider} />
      <View style={styles.content}>
        {children}
      </View>
    </View>
  );
}
