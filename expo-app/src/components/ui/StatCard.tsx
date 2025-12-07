import React, { useEffect, useRef } from "react";
import { View, Text, StyleSheet, Animated } from "react-native";
import { Feather } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { colors, radius, spacing, colorAlpha, typography, animation } from "../../theme/tokens";
import Card from "./Card";

interface StatCardProps {
  icon: string;
  label: string;
  value: number | string;
  trend?: number;
  color?: string;
}

export const StatCard: React.FC<StatCardProps> = ({
  icon,
  label,
  value,
  trend,
  color = colors.primary,
}) => {
  const countAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (typeof value === "number") {
      Animated.timing(countAnim, {
        toValue: value,
        duration: 1500,
        useNativeDriver: false,
      }).start();
    }
  }, [value]);

  return (
    <Card variant="glass" interactive>
      <View style={styles.content}>
        <View
          style={[
            styles.iconContainer,
            { backgroundColor: `${color}20` },
          ]}
        >
          <Feather name={icon as any} size={24} color={color} />
        </View>

        <Text style={styles.label}>{label}</Text>

        <Animated.Text
          style={[
            styles.value,
            { color },
          ]}
        >
          {typeof value === "number"
            ? countAnim.interpolate({
                inputRange: [0, value],
                outputRange: ["0", String(value)],
              })
            : value}
        </Animated.Text>

        {trend !== undefined && (
          <Text
            style={[
              styles.trend,
              { color: trend > 0 ? colors.success : colors.error },
            ]}
          >
            {trend > 0 ? "↑" : "↓"} {Math.abs(trend)}%
          </Text>
        )}
      </View>
    </Card>
  );
};

const styles = StyleSheet.create({
  content: {
    alignItems: "center",
    gap: spacing.md,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: radius.md,
    justifyContent: "center",
    alignItems: "center",
  },
  label: {
    fontSize: typography.caption.size,
    color: colors.muted,
    fontWeight: typography.caption.weight,
    marginTop: spacing.sm,
  },
  value: {
    fontSize: 28,
    fontWeight: "700",
    marginVertical: spacing.sm,
  },
  trend: {
    fontSize: typography.button.size,
    fontWeight: typography.button.weight,
  },
});

export default StatCard;
