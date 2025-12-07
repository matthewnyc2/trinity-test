import React, { useState, memo } from "react";
import {
  View,
  TextInput,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle,
  TextInputProps,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors, radius, spacing, typography } from "../../theme/tokens";

export type InputType = "text" | "email" | "password" | "phone" | "number";

interface InputProps extends Omit<TextInputProps, "style"> {
  label?: string;
  placeholder?: string;
  type?: InputType;
  error?: string;
  disabled?: boolean;
  containerStyle?: ViewStyle;
  style?: TextStyle; // Allow style prop
  inputStyle?: TextStyle;
  labelStyle?: TextStyle;
  errorStyle?: TextStyle;
  value?: string;
  onChangeText?: (text: string) => void;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

function InputComponent({
  label,
  placeholder,
  type = "text",
  error,
  disabled = false,
  containerStyle,
  style,
  inputStyle,
  labelStyle,
  errorStyle,
  value,
  onChangeText,
  leftIcon,
  rightIcon,
  ...props
}: InputProps) {
  const [isFocused, setIsFocused] = useState(false);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const getKeyboardType = () => {
    switch (type) {
      case "email":
        return "email-address";
      case "phone":
        return "phone-pad";
      case "number":
        return "numeric";
      default:
        return "default";
    }
  };

  const getAutoCapitalize = () => {
    if (type === "email") return "none";
    return "sentences";
  };

  const isPassword = type === "password";
  const secureTextEntry = isPassword && !isPasswordVisible;

  const containerStyles: ViewStyle[] = [styles.container, containerStyle].filter(Boolean) as ViewStyle[];

  const inputContainerStyles: ViewStyle[] = [
    styles.inputContainer,
    isFocused && styles.inputContainerFocused,
    error && styles.inputContainerError,
    disabled && styles.inputContainerDisabled,
  ].filter(Boolean) as ViewStyle[];

  const inputStyles: TextStyle[] = [
    styles.input,
    leftIcon && styles.inputWithLeftIcon,
    rightIcon && styles.inputWithRightIcon,
    disabled && styles.inputDisabled,
    inputStyle,
    style,
  ].filter(Boolean) as TextStyle[];

  return (
    <View style={containerStyles}>
      {label && <Text style={[styles.label, labelStyle]}>{label}</Text>}
      <View style={inputContainerStyles}>
        {leftIcon && <View style={styles.leftIconContainer}>{leftIcon}</View>}
        <TextInput
          {...props}
          style={inputStyles}
          placeholder={placeholder}
          value={value}
          onChangeText={onChangeText}
          editable={!disabled}
          keyboardType={getKeyboardType()}
          autoCapitalize={getAutoCapitalize()}
          secureTextEntry={secureTextEntry}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholderTextColor={colors.muted}
          accessibilityLabel={label}
          accessibilityHint={error || undefined}
        />
        {isPassword && (
          <TouchableOpacity
            style={styles.rightIconContainer}
            onPress={() => setIsPasswordVisible(!isPasswordVisible)}
            accessibilityRole="button"
            accessibilityLabel={isPasswordVisible ? "Hide password" : "Show password"}
            accessibilityHint="Double tap to toggle password visibility"
          >
            <Ionicons name={isPasswordVisible ? "eye-off" : "eye"} size={20} color={colors.muted} />
          </TouchableOpacity>
        )}
        {rightIcon && !isPassword && <View style={styles.rightIconContainer}>{rightIcon}</View>}
      </View>
      {error && <Text style={[styles.error, errorStyle]}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.md,
  },
  label: {
    fontSize: typography.small,
    fontWeight: "600",
    color: '#e5e5e5',
    marginBottom: spacing.sm,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: '#404040',
    borderRadius: 4,
    backgroundColor: '#1a1a1a',
    minHeight: 48,
  },
  inputContainerFocused: {
    borderColor: '#3b82f6',
    borderWidth: 2,
  },
  inputContainerError: {
    borderColor: '#ef4444',
  },
  inputContainerDisabled: {
    backgroundColor: '#262626',
    borderColor: '#333333',
  },
  input: {
    flex: 1,
    paddingHorizontal: spacing.md,
    paddingVertical: 12,
    fontSize: typography.body,
    color: '#ffffff',
  },
  inputWithLeftIcon: {
    paddingLeft: spacing.sm,
  },
  inputWithRightIcon: {
    paddingRight: spacing.sm,
  },
  inputDisabled: {
    color: '#737373',
  },
  leftIconContainer: {
    paddingLeft: spacing.md,
    paddingRight: spacing.sm,
  },
  rightIconContainer: {
    paddingRight: spacing.md,
    paddingLeft: spacing.sm,
  },
  error: {
    fontSize: typography.small,
    color: '#ef4444',
    marginTop: spacing.sm,
    marginLeft: spacing.sm,
  },
});

export const Input = memo(InputComponent);

export default Input;
