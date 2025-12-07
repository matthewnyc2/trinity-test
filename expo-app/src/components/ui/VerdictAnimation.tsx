import React, { useEffect, useRef } from "react";
import { View, Text, StyleSheet, Animated } from "react-native";
import { Feather } from "@expo/vector-icons";
import { colors, typography, spacing, colorAlpha } from "../../theme/tokens";

interface VerdictAnimationProps {
  verdict: "safe" | "suspicious" | "scam";
  confidence: number;
  onAnimationComplete?: () => void;
}

export const VerdictAnimation: React.FC<VerdictAnimationProps> = ({
  verdict,
  confidence,
  onAnimationComplete,
}) => {
  const scaleAnim = useRef(new Animated.Value(0)).current;
  const rotateAnim = useRef(new Animated.Value(0)).current;
  const opacityAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const animations = {
      safe: () => {
        // Scale and glow pulse
        Animated.sequence([
          Animated.spring(scaleAnim, {
            toValue: 1,
            useNativeDriver: true,
            friction: 6,
            tension: 40,
          }),
          Animated.loop(
            Animated.sequence([
              Animated.timing(scaleAnim, {
                toValue: 1.1,
                duration: 600,
                useNativeDriver: true,
              }),
              Animated.timing(scaleAnim, {
                toValue: 1,
                duration: 600,
                useNativeDriver: true,
              }),
            ]),
            { iterations: 2 }
          ),
          Animated.timing(opacityAnim, {
            toValue: 0,
            duration: 500,
            delay: 300,
            useNativeDriver: true,
          }),
        ]).start(onAnimationComplete);
      },
      suspicious: () => {
        // Wobble effect
        Animated.sequence([
          Animated.spring(scaleAnim, {
            toValue: 1,
            useNativeDriver: true,
          }),
          Animated.loop(
            Animated.sequence([
              Animated.timing(rotateAnim, {
                toValue: -8,
                duration: 100,
                useNativeDriver: true,
              }),
              Animated.timing(rotateAnim, {
                toValue: 8,
                duration: 100,
                useNativeDriver: true,
              }),
              Animated.timing(rotateAnim, {
                toValue: 0,
                duration: 100,
                useNativeDriver: true,
              }),
            ]),
            { iterations: 3 }
          ),
        ]).start(onAnimationComplete);
      },
      scam: () => {
        // Shake effect
        Animated.sequence([
          Animated.spring(scaleAnim, {
            toValue: 1,
            useNativeDriver: true,
          }),
          Animated.loop(
            Animated.sequence([
              Animated.timing(rotateAnim, {
                toValue: -12,
                duration: 80,
                useNativeDriver: true,
              }),
              Animated.timing(rotateAnim, {
                toValue: 12,
                duration: 80,
                useNativeDriver: true,
              }),
            ]),
            { iterations: 4 }
          ),
        ]).start(onAnimationComplete);
      },
    };

    animations[verdict]();
  }, []);

  const verdictConfig = {
    safe: {
      bg: colors.success,
      bgLight: colorAlpha.successLight,
      label: "SAFE",
      emoji: "✓",
      description: "This email looks legitimate",
    },
    suspicious: {
      bg: colors.warning,
      bgLight: colorAlpha.warningLight,
      label: "SUSPICIOUS",
      emoji: "⚠",
      description: "This email has suspicious characteristics",
    },
    scam: {
      bg: colors.error,
      bgLight: colorAlpha.errorLight,
      label: "SCAM",
      emoji: "✕",
      description: "This email appears to be fraudulent",
    },
  };

  const config = verdictConfig[verdict];

  const rotateInterpolation = rotateAnim.interpolate({
    inputRange: [-12, 12],
    outputRange: ["-12deg", "12deg"],
  });

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          styles.badgeContainer,
          {
            transform: [
              { scale: scaleAnim },
              { rotate: rotateInterpolation },
            ],
            opacity: opacityAnim,
          },
        ]}
      >
        <View
          style={[
            styles.badge,
            {
              backgroundColor: config.bgLight,
              borderColor: config.bg,
            },
          ]}
        >
          <Text style={[styles.emoji]}>{config.emoji}</Text>
          <Text style={[styles.label, { color: config.bg }]}>
            {config.label}
          </Text>
          <Text style={[styles.confidence, { color: config.bg }]}>
            {Math.round(confidence * 100)}% Confidence
          </Text>
          <Text style={[styles.description]}>{config.description}</Text>
        </View>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: spacing.xxxl,
  },
  badgeContainer: {
    width: "100%",
    paddingHorizontal: spacing.lg,
  },
  badge: {
    borderRadius: 24,
    borderWidth: 2,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.xxl,
    alignItems: "center",
    gap: spacing.md,
  },
  emoji: {
    fontSize: 56,
  },
  label: {
    fontSize: typography.h2.size,
    fontWeight: "700",
  },
  confidence: {
    fontSize: typography.button.size,
    fontWeight: typography.button.weight,
    marginBottom: spacing.sm,
  },
  description: {
    fontSize: typography.body.size,
    color: colors.textSecondary,
    textAlign: "center",
    marginTop: spacing.sm,
  },
});

export default VerdictAnimation;
