import React from 'react';
import { TouchableOpacity } from 'react-native';
import { ExpandableCardProps } from './types';
import { useExpandableCard } from './hooks';
import { CardHeader } from './CardHeader';
import { CardPreview } from './CardPreview';
import { CardContent } from './CardContent';
import { styles } from './styles';
import './platformSetup';

export function ExpandableCard({
  icon,
  title,
  subtitle,
  preview,
  children,
  defaultExpanded = false,
}: ExpandableCardProps) {
  const { expanded, toggleExpanded, chevronRotation } = useExpandableCard(defaultExpanded);

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={toggleExpanded}
      activeOpacity={0.7}
    >
      <CardHeader
        icon={icon}
        title={title}
        subtitle={subtitle}
        chevronRotation={chevronRotation}
      />

      {preview && !expanded && (
        <CardPreview preview={preview} />
      )}

      {expanded && (
        <CardContent>
          {children}
        </CardContent>
      )}
    </TouchableOpacity>
  );
}
