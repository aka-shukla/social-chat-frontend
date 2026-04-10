import React from "react";
import { View, Text, StyleSheet } from "react-native";

interface DividerProps {
  text?: string;
}

export function Divider({ text = "Or continue with" }: DividerProps) {
  return (
    <View style={styles.container}>
      <View style={styles.line} />
      <Text style={styles.text}>{text}</Text>
      <View style={styles.line} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 24,
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: "#e5e7eb",
  },
  text: {
    fontSize: 14,
    color: "#6b7280",
    marginHorizontal: 16,
    fontWeight: "500",
  },
});