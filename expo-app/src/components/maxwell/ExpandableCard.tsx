import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
  LayoutAnimation,
  Platform,
  UIManager,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { maxwellColors, maxwellSpacing, maxwellRadius, maxwellTypography } from '../../theme/maxwell';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

interface ExpandableCardProps {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  subtitle?: string;
  preview?: string;
  children: React.ReactNode;
  defaultExpanded?: boolean;
}

export function ExpandableCard({
  icon,
  title,
  subtitle,
  preview,
  children,
  defaultExpanded = false,
}: ExpandableCardProps) {
  const [expanded, setExpanded] = useState(defaultExpanded);
  const rotateAnim = useRef(new Animated.Value(defaultExpanded ? 1 : 0)).current;

  const toggleExpanded = () => {
    const willExpand = !expanded;
    
    LayoutAnimation.configureNext(
      LayoutAnimation.create(
        250,
        LayoutAnimation.Types.easeInEaseOut,
        LayoutAnimation.Properties.opacity
      )
    );

    Animated.timing(rotateAnim, {
      toValue: willExpand ? 1 : 0,
      duration: 250,
      useNativeDriver: true,
    }).start();

    setExpanded(willExpand);
  };

  const chevronRotation = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '90deg'],
  });

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={toggleExpanded}
      activeOpacity={0.7}
    >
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

      {preview && !expanded && (
        <View style={styles.previewContainer}>
          <View style={styles.divider} />
          <Text style={styles.preview} numberOfLines={2}>
            {preview}
          </Text>
        </View>
      )}

      {expanded && (
        <View style={styles.contentContainer}>
          <View style={styles.divider} />
          <View style={styles.content}>
            {children}
          </View>
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: maxwellColors.cardBackground,
    borderRadius: maxwellRadius.lg,
    borderWidth: 1,
    borderColor: maxwellColors.border,
    marginBottom: maxwellSpacing.md,
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: maxwellSpacing.lg,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0, 217, 163, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: maxwellSpacing.md,
  },
  headerText: {
    flex: 1,
  },
  title: {
    fontSize: maxwellTypography.h3,
    fontWeight: '600',
    color: maxwellColors.textPrimary,
    marginBottom: 2,
  },
  subtitle: {
    fontSize: maxwellTypography.caption,
    color: maxwellColors.textSecondary,
  },
  previewContainer: {
    paddingHorizontal: maxwellSpacing.lg,
    paddingBottom: maxwellSpacing.lg,
  },
  divider: {
    height: 1,
    backgroundColor: maxwellColors.border,
    marginBottom: maxwellSpacing.md,
  },
  preview: {
    fontSize: maxwellTypography.bodySmall,
    color: maxwellColors.textSecondary,
    lineHeight: 20,
  },
  contentContainer: {
    paddingHorizontal: maxwellSpacing.lg,
    paddingBottom: maxwellSpacing.lg,
  },
  content: {
    // Content styles handled by children
  },
});
