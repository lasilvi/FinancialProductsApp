import React from "react";
import { View, TextInput, Text, StyleSheet } from "react-native";

type CustomInputProps = {
  value: string;
  onChangeText: (value: string) => void;
  placeholder: string;
  error?: string | undefined;
  disabled?: boolean;
};

export const CustomInput = ({ value, onChangeText, placeholder, error, disabled }: CustomInputProps) => (
  <View style={styles.container}>
    <TextInput
      value={value}
      onChangeText={onChangeText}
      placeholder={placeholder}
      editable={!disabled}
      style={[styles.input, error ? styles.inputError : null, disabled ? styles.disabledInput : null]}
      placeholderTextColor="#666"
    />
    {error ? <Text style={styles.errorText}>{error}</Text> : null}
  </View>
);

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  input: {
    width: "100%",
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ccc",
    backgroundColor: "#fff",
  },
  inputError: {
    borderColor: "#dc3545",
  },
  disabledInput: {
    backgroundColor: "#ececec",
  },
  errorText: {
    marginTop: 6,
    color: "#dc3545",
  },
});
