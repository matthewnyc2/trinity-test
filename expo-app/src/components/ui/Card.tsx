import React, { useRef } from "react";
import { View, StyleSheet, ViewProps, Animated, TouchableOpacity } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { colors, radius, spacing, shadows, colorAlpha } from "../../theme/tokens";

interface CardProps extends ViewProps {
  children: React.ReactNode;
  variant?: "default" | "elevated" | "glass";
  interactive?: boolean;
  onPress?: () => void;
}

export const Card: React.FC<CardProps> = ({
  style,
  children,
  variant = "default",
  interactive = false,
  onPress,
  ...rest
}) => {
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const elevationAnim = useRef(new Animated.Value(0)).current;

  const handlePressIn = () => {
    if (interactive) {
      Animated.parallel([
        Animated.spring(scaleAnim, {
          toValue: 1.02,
          useNativeDriver: true,
          friction: 8,
        }),
        Animated.timing(elevationAnim, {
          toValue: 4,
          duration: 150,
          useNativeDriver: false,
        }),
      ]).start();
    }
  };

  const handlePressOut = () => {
    if (interactive) {
      Animated.parallel([
        Animated.spring(scaleAnim, {
          toValue: 1,
          useNativeDriver: true,
          friction: 8,
        }),
        Animated.timing(elevationAnim, {
          toValue: 0,
          duration: 150,
          useNativeDriver: false,
        }),
      ]).start();
    }
  };

  const getCardStyle = () => {
    const base: ViewProps["style"][] = [styles.card];

    switch (variant) {
      case "elevated":
        base.push(styles.cardElevated);
        break;
      case "glass":
        base.push(styles.cardGlass);
        break;
    }

    if (interactive) {
      base.push(styles.cardInteractive);
    }

    if (style) {
      base.push(style);
    }

    return base;
  };

  const Wrapper = interactive ? TouchableOpacity : View;

  const cardContent = (
    <Animated.View
      style={[
        {
          transform: [{ scale: scaleAnim }],
          elevation: elevationAnim as any,
        },
      ]}
    >
      <Wrapper
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        onPress={onPress}
        activeOpacity={0.8}
      >
        {variant === "glass" ? (
          <LinearGradient
            colors={[
              colorAlpha.glassDark,
              colorAlpha.glassLight,
            ]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={[getCardStyle()]}
          >
            {children}
          </LinearGradient>
        ) : (
          <View style={getCardStyle()} {...rest}>
            {children}
          </View>
        )}
      </Wrapper>
    </Animated.View>
  );

  return cardContent;
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colorAlpha.primaryBorder,
    padding: spacing.lg,
    ...shadows.md,
  },
  cardElevated: {
    backgroundColor: colors.surfaceElevated,
    borderColor: colorAlpha.primaryBorder,
    ...shadows.lg,
  },
  cardGlass: {
    backgroundColor: "transparent",
    borderColor: colorAlpha.primaryBorder,
    ...shadows.md,
  },
  cardInteractive: {
    overflow: "hidden",
  },
});

export default Card;
