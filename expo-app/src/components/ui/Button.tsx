import React, { memo, useRef } from "react";
import {
  TouchableOpacity,
  Text,
  View,
  StyleSheet,
  ActivityIndicator,
  ViewStyle,
  TextStyle,
  TouchableOpacityProps,
  Animated,
} from "react-native";
import { colors, radius, typography, spacing, shadows } from "../../theme/tokens";

export type ButtonVariant = "primary" | "secondary" | "danger" | "ghost";

interface ButtonProps extends Omit<TouchableOpacityProps, "style"> {
  title: string;
  variant?: ButtonVariant;
  loading?: boolean;
  disabled?: boolean;
  size?: "sm" | "md" | "lg";
  onPress?: () => void;
  style?: ViewStyle;
  textStyle?: TextStyle;
  icon?: React.ReactNode;
}

function ButtonComponent({
  title,
  variant = "primary",
  loading = false,
  disabled = false,
  size = "md",
  onPress,
  style,
  textStyle,
  icon,
  ...props
}: ButtonProps) {
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const isDisabled = disabled || loading;

  const handlePressIn = () => {
    if (!isDisabled) {
      Animated.spring(scaleAnim, {
        toValue: 0.95,
        useNativeDriver: true,
        friction: 7,
      }).start();
    }
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
      friction: 7,
    }).start();
  };

  const sizeStyles = {
    sm: { paddingVertical: 8, paddingHorizontal: 12, height: 32 },
    md: { paddingVertical: 12, paddingHorizontal: 16, height: 40 },
    lg: { paddingVertical: 14, paddingHorizontal: 20, height: 48 },
  };

  const getButtonStyle = () => {
    const baseStyle: ViewStyle[] = [styles.button, sizeStyles[size]];

    switch (variant) {
      case "primary":
        baseStyle.push(styles.primaryButton);
        break;
      case "secondary":
        baseStyle.push(styles.secondaryButton);
        break;
      case "danger":
        baseStyle.push(styles.dangerButton);
        break;
      case "ghost":
        baseStyle.push(styles.ghostButton);
        break;
    }

    if (isDisabled) {
      baseStyle.push(styles.disabledButton);
    }

    if (style) {
      baseStyle.push(style);
    }

    return baseStyle;
  };

  const getTextStyle = () => {
    const baseStyle: TextStyle[] = [styles.text];

    switch (variant) {
      case "primary":
        baseStyle.push(styles.primaryText);
        break;
      case "secondary":
        baseStyle.push(styles.secondaryText);
        break;
      case "danger":
        baseStyle.push(styles.dangerText);
        break;
      case "ghost":
        baseStyle.push(styles.ghostText);
        break;
    }

    if (isDisabled) {
      baseStyle.push(styles.disabledText);
    }

    if (textStyle) {
      baseStyle.push(textStyle);
    }

    return baseStyle;
  };

  const getIndicatorColor = () => {
    if (variant === "ghost") return colors.primary;
    if (variant === "secondary") return colors.primary;
    if (variant === "danger") return colors.text;
    return colors.text;
  };

  return (
    <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
      <TouchableOpacity
        {...props}
        style={getButtonStyle()}
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        disabled={isDisabled}
        activeOpacity={0.8}
        accessibilityRole="button"
        accessibilityLabel={title}
        accessibilityHint={loading ? "Loading" : disabled ? "Disabled" : undefined}
        accessibilityState={{ disabled: isDisabled }}
      >
        {loading ? (
          <ActivityIndicator color={getIndicatorColor()} size="small" />
        ) : (
          <View style={styles.content}>
            {icon && <View style={styles.iconContainer}>{icon}</View>}
            <Text style={getTextStyle()}>{title}</Text>
          </View>
        )}
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: radius.md,
    alignItems: "center",
    justifyContent: "center",
  },
  content: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  iconContainer: {
    marginRight: spacing.sm,
  },
  
  // Primary - Gradient blue with glow
  primaryButton: {
    backgroundColor: colors.primary,
    ...shadows.md,
  },
  primaryText: {
    color: colors.text,
    fontSize: typography.button.size,
    fontWeight: typography.button.weight,
  },

  // Secondary - Transparent with border
  secondaryButton: {
    backgroundColor: "transparent",
    borderWidth: 1,
    borderColor: colors.border,
  },
  secondaryText: {
    color: colors.textSecondary,
    fontSize: typography.button.size,
    fontWeight: typography.button.weight,
  },

  // Danger - Red with error styling
  dangerButton: {
    backgroundColor: "transparent",
    borderWidth: 1,
    borderColor: colors.error,
  },
  dangerText: {
    color: colors.error,
    fontSize: typography.button.size,
    fontWeight: typography.button.weight,
  },

  // Ghost - Transparent, primary text
  ghostButton: {
    backgroundColor: "transparent",
  },
  ghostText: {
    color: colors.primary,
    fontSize: typography.button.size,
    fontWeight: typography.button.weight,
  },

  // Disabled state
  disabledButton: {
    opacity: 0.5,
  },
  disabledText: {
    color: colors.muted,
  },

  text: {
    textAlign: "center",
  },
});

export const Button = memo(ButtonComponent);

export default Button;
