import React, { useEffect, useRef } from "react";
import { View, Text, StyleSheet, Animated } from "react-native";
import { Feather } from "@expo/vector-icons";
import { colors, radius, spacing, colorAlpha, typography, animation } from "../../theme/tokens";

interface VerdictBadgeProps {
  verdict: "safe" | "suspicious" | "scam";
  confidence: number;
  animated?: boolean;
}

export const VerdictBadge: React.FC<VerdictBadgeProps> = ({
  verdict,
  confidence,
  animated = true,
}) => {
  const scaleAnim = useRef(new Animated.Value(0)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    // Scale-in animation
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
      friction: 8,
      tension: 40,
    }).start();

    // Pulse animation
    if (animated) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.05,
            duration: animation.slow,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: animation.slow,
            useNativeDriver: true,
          }),
        ])
      ).start();
    }
  }, []);

  const verdictConfig = {
    safe: {
      color: colors.success,
      bgColor: colorAlpha.successLight,
      borderColor: colorAlpha.successBorder,
      icon: "check-circle",
      label: "SAFE",
    },
    suspicious: {
      color: colors.warning,
      bgColor: colorAlpha.warningLight,
      borderColor: colorAlpha.warningBorder,
      icon: "alert-circle",
      label: "SUSPICIOUS",
    },
    scam: {
      color: colors.error,
      bgColor: colorAlpha.errorLight,
      borderColor: colorAlpha.errorBorder,
      icon: "x-circle",
      label: "SCAM",
    },
  };

  const config = verdictConfig[verdict];

  return (
    <Animated.View
      style={{
        transform: [
          { scale: scaleAnim },
          { scale: pulseAnim },
        ],
      }}
    >
      <View
        style={[
          styles.badge,
          {
            backgroundColor: config.bgColor,
            borderColor: config.borderColor,
          },
        ]}
      >
        <Feather name={config.icon as any} size={16} color={config.color} />
        <Text style={[styles.label, { color: config.color }]}>
          {config.label} ({Math.round(confidence * 100)}%)
        </Text>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  badge: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.xs,
    borderWidth: 1,
  },
  label: {
    fontSize: typography.label.size,
    fontWeight: typography.label.weight,
  },
});

export default VerdictBadge;
