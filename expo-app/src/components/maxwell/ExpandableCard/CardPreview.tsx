import React from 'react';
import { View, Text } from 'react-native';
import { styles } from './styles';

interface CardPreviewProps {
  preview: string;
}

export function CardPreview({ preview }: CardPreviewProps) {
  return (
    <View style={styles.previewContainer}>
      <View style={styles.divider} />
      <Text style={styles.preview} numberOfLines={2}>
        {preview}
      </Text>
    </View>
  );
}
