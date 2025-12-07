import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Feather } from '@expo/vector-icons';
import { colors, spacing } from '../../theme/tokens';

interface HeaderProps {
  showBack?: boolean;
  title?: string;
  subtitle?: string;
  onBack?: () => void;
}

export function Header({ showBack = false, title = 'MAXWELL', subtitle = 'by MailShield', onBack }: HeaderProps) {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      router.back();
    }
  };

  return (
    <View style={[styles.header, { paddingTop: insets.top }]}>
      {showBack ? (
        <TouchableOpacity onPress={handleBack} style={styles.backButton}>
          <Feather name="arrow-left" size={24} color={colors.text} />
        </TouchableOpacity>
      ) : (
        <View style={styles.backButton} />
      )}

      <View style={styles.brand}>
        <Text style={styles.brandLogo}>{title}</Text>
        <Text style={styles.brandSubtitle}>{subtitle}</Text>
      </View>

      {/* Spacer for centering */}
      <View style={styles.backButton} />
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    backgroundColor: colors.background,
  },
  backButton: {
    width: 36,
    height: 36,
    justifyContent: 'center',
    alignItems: 'center',
  },
  brand: {
    alignItems: 'center',
  },
  brandLogo: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.primary,
    letterSpacing: 2,
  },
  brandSubtitle: {
    fontSize: 11,
    color: colors.muted,
    marginTop: -2,
  },
});
