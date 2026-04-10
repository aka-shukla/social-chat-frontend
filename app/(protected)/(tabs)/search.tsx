import React, { useState } from "react";
import { StyleSheet, TextInput, View } from "react-native";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { IconSymbol } from "@/components/ui/icon-symbol";

export default function SearchScreen() {
  const [query, setQuery] = useState("");

  return (
    <ThemedView style={styles.container}>
      <View style={styles.searchContainer}>
        <IconSymbol
          name="magnifyingglass"
          size={20}
          color="#888"
          style={styles.icon as any}
        />
        <TextInput
          style={styles.searchInput}
          placeholder="Search for users..."
          placeholderTextColor="#888"
          value={query}
          onChangeText={setQuery}
        />
      </View>

      {query.length > 0 ? (
        <ThemedText style={styles.resultsText}>
          Searching for {query}...
        </ThemedText>
      ) : (
        <ThemedText style={styles.emptyText}>
          Find your friends and other users here.
        </ThemedText>
      )}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 60,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f0f0f0",
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 50,
  },
  icon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: "#000",
  },
  resultsText: {
    marginTop: 20,
    fontSize: 16,
    textAlign: "center",
    color: "#666",
  },
  emptyText: {
    marginTop: 40,
    fontSize: 16,
    textAlign: "center",
    color: "#888",
  },
});
