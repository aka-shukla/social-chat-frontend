import React from "react";
import { TouchableOpacity, Text, View, StyleSheet } from "react-native";

interface GoogleButtonProps {
  title: string;
  onPress: () => void;
  disabled?: boolean;
}

export function GoogleButton({ title, onPress, disabled = false }: GoogleButtonProps) {
  return (
    <TouchableOpacity
      style={[styles.button, disabled && styles.disabled]}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.8}
    >
      <View style={styles.iconContainer}>
        <View style={styles.googleIcon}>
          <Text style={styles.googleG}>G</Text>
        </View>
      </View>
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    height: 52,
    backgroundColor: "#fff",
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: "#d1d5db",
    paddingHorizontal: 24,
  },
  disabled: {
    opacity: 0.5,
  },
  iconContainer: {
    width: 20,
    height: 20,
    marginRight: 12,
  },
  googleIcon: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: "#fff",
    borderWidth: 2,
    borderColor: "#4285f4",
    justifyContent: "center",
    alignItems: "center",
  },
  googleG: {
    fontSize: 12,
    fontWeight: "700",
    color: "#4285f4",
  },
  text: {
    fontSize: 16,
    fontWeight: "500",
    color: "#374151",
  },
});