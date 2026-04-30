import React from "react";
import { TouchableOpacity, Text, StyleSheet, ViewStyle, StyleProp } from "react-native";

type CustomButtonProps = {
  title: string;
  onPress: () => void;
  variant?: "primary" | "secondary" | "danger";
  style?: StyleProp<ViewStyle>;
};

export const CustomButton = ({ title, onPress, variant = "primary", style }: CustomButtonProps) => {
  const buttonStyle = [
    styles.button,
    variant === "secondary" ? styles.secondary : variant === "danger" ? styles.danger : styles.primary,
    style,
  ];
  const textStyle = [styles.text, variant === "secondary" ? styles.secondaryText : null];

  return (
    <TouchableOpacity style={buttonStyle} onPress={onPress} accessibilityRole="button">
      <Text style={textStyle}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    paddingVertical: 14,
    paddingHorizontal: 18,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    minWidth: 120,
  },
  primary: {
    backgroundColor: "#2563eb",
  },
  secondary: {
    backgroundColor: "#f8fafc",
    borderWidth: 1,
    borderColor: "#cbd5e1",
  },
  danger: {
    backgroundColor: "#dc2626",
  },
  text: {
    color: "#ffffff",
    fontWeight: "700",
  },
  secondaryText: {
    color: "#334155",
  },
});
