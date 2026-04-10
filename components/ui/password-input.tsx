import React, { useState } from "react";
import {
  View,
  TextInput as RNTextInput,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInputProps as RNTextInputProps,
} from "react-native";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";

interface PasswordInputProps extends Omit<RNTextInputProps, "secureTextEntry"> {
  label?: string;
  error?: string;
  showStrengthIndicator?: boolean;
}

export function PasswordInput({
  label,
  error,
  showStrengthIndicator = false,
  value,
  ...props
}: PasswordInputProps) {
  const [isFocused, setIsFocused] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const getStrength = (password: string): { level: string; color: string } => {
    if (!password) return { level: "", color: "transparent" };
    if (password.length < 6) return { level: "Weak", color: "#ef4444" };
    if (password.length < 10) return { level: "Medium", color: "#f59e0b" };
    return { level: "Strong", color: "#10b981" };
  };

  const strength = showStrengthIndicator ? getStrength(value || "") : { level: "", color: "transparent" };

  return (
    <View style={styles.container}>
      {label && <Text style={styles.label}>{label}</Text>}
      <View
        style={[
          styles.inputContainer,
          isFocused && styles.inputFocused,
          error && styles.inputError,
        ]}
      >
        <MaterialIcons
          name="lock-outline"
          size={20}
          color={isFocused ? "#2563eb" : "#9ca3af"}
          style={styles.leftIcon}
        />
        <RNTextInput
          style={styles.input}
          placeholder="Password"
          placeholderTextColor="#9ca3af"
          secureTextEntry={!isVisible}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          value={value}
          {...props}
        />
        <TouchableOpacity
          onPress={() => setIsVisible(!isVisible)}
          style={styles.eyeButton}
        >
          <MaterialIcons
            name={isVisible ? "visibility-off" : "visibility"}
            size={20}
            color="#9ca3af"
          />
        </TouchableOpacity>
      </View>
      {showStrengthIndicator && strength.level && (
        <View style={styles.strengthContainer}>
          <View style={[styles.strengthBar, { backgroundColor: strength.color }]} />
          <Text style={[styles.strengthText, { color: strength.color }]}>{strength.level}</Text>
        </View>
      )}
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: "500",
    color: "#374151",
    marginBottom: 8,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f3f4f6",
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: "transparent",
  },
  inputFocused: {
    borderColor: "#2563eb",
    backgroundColor: "#fff",
  },
  inputError: {
    borderColor: "#ef4444",
  },
  leftIcon: {
    marginLeft: 16,
  },
  input: {
    flex: 1,
    height: 52,
    paddingHorizontal: 12,
    fontSize: 16,
    color: "#111827",
  },
  eyeButton: {
    padding: 12,
  },
  strengthContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 8,
  },
  strengthBar: {
    height: 4,
    width: 60,
    borderRadius: 2,
    marginRight: 8,
  },
  strengthText: {
    fontSize: 12,
    fontWeight: "500",
  },
  errorText: {
    fontSize: 12,
    color: "#ef4444",
    marginTop: 4,
    marginLeft: 4,
  },
});