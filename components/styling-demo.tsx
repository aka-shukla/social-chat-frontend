import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, useColorScheme } from 'react-native';

export default function StylingDemo() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const background = isDark ? '#1a1a1a' : '#f5f5f5';
  const cardBg = isDark ? '#2a2a2a' : '#fff';
  const textColor = isDark ? '#fff' : '#333';

  return (
    <View style={[container, { backgroundColor: background }]}>
      <Text style={[sectionTitle, { color: textColor }]}>1️⃣ StyleSheet API (Industry Standard)</Text>
      <View style={[card, { backgroundColor: cardBg }]}>
        <Text style={[description, { color: textColor }]}>
          The default approach. Uses StyleSheet.create() for optimized performance.
          Styles are JavaScript objects - type-safe and fast.
        </Text>
        <TouchableOpacity style={button}>
          <Text style={buttonText}>StyleSheet Button</Text>
        </TouchableOpacity>
        <View style={codeBlock}>
          <Text style={codeText}>{`const styles = StyleSheet.create({ ... })`}</Text>
        </View>
      </View>

      <Text style={[sectionTitle, { color: textColor, marginTop: 20 }]}>2️⃣ CSS-in-JS (styled-components)</Text>
      <View style={[card, { backgroundColor: cardBg }]}>
        <Text style={[description, { color: textColor }]}>
          Component-level encapsulation. Define styles alongside components using 
          tagged template literals. Great for theming.
        </Text>
        <View style={button}>
          <Text style={buttonText}>Styled Button</Text>
        </View>
        <View style={codeBlock}>
          <Text style={codeText}>const StyledButton = styled.TouchableOpacity...</Text>
        </View>
      </View>

      <Text style={[sectionTitle, { color: textColor, marginTop: 20 }]}>3️⃣ NativeWind (Tailwind)</Text>
      <View style={[card, { backgroundColor: cardBg }]}>
        <Text style={[description, { color: textColor }]}>
          Tailwind CSS utilities for React Native. Use className prop.
          Best for teams with web/Tailwind experience.
        </Text>
        <View style={[button, { backgroundColor: '#10B981' }]}>
          <Text style={buttonText}>NativeWind Button</Text>
        </View>
        <View style={codeBlock}>
          <Text style={codeText}>{`<View className="p-4 bg-green-500">`}</Text>
        </View>
      </View>

      <Text style={[sectionTitle, { color: textColor, marginTop: 20 }]}>📊 Comparison</Text>
      <View style={[card, { backgroundColor: cardBg }]}>
        <View style={comparisonRow}>
          <View style={compItem}>
            <Text style={[compTitle, { color: textColor }]}>StyleSheet</Text>
            <Text style={[compText, { color: textColor }]}>⭐ Performance</Text>
            <Text style={[compText, { color: textColor }]}>⭐ DX</Text>
          </View>
          <View style={compItem}>
            <Text style={[compTitle, { color: textColor }]}>styled-components</Text>
            <Text style={[compText, { color: textColor }]}>⭐ Performance</Text>
            <Text style={[compText, { color: textColor }]}>⭐⭐ DX</Text>
          </View>
          <View style={compItem}>
            <Text style={[compTitle, { color: textColor }]}>NativeWind</Text>
            <Text style={[compText, { color: textColor }]}>⭐ Performance</Text>
            <Text style={[compText, { color: textColor }]}>⭐⭐ DX</Text>
          </View>
        </View>
        <Text style={[note, { color: textColor }]}>
          DX = Developer Experience | ⭐ = Good | ⭐⭐ = Great
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 12 },
  card: { padding: 16, borderRadius: 12, marginBottom: 12 },
  description: { fontSize: 14, lineHeight: 20, marginBottom: 12 },
  button: { backgroundColor: '#007AFF', padding: 14, borderRadius: 8, alignItems: 'center', marginBottom: 12 },
  buttonText: { color: '#fff', fontWeight: '600' },
  codeBlock: { backgroundColor: '#1e1e1e', padding: 12, borderRadius: 8 },
  codeText: { color: '#a5d6ff', fontSize: 12, fontFamily: 'monospace' },
  comparisonRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  compItem: { flex: 1 },
  compTitle: { fontWeight: '600', fontSize: 12, marginBottom: 4 },
  compText: { fontSize: 11 },
  note: { fontSize: 12, textAlign: 'center' },
});

const container = styles.container;
const sectionTitle = styles.sectionTitle;
const card = styles.card;
const description = styles.description;
const button = styles.button;
const buttonText = styles.buttonText;
const codeBlock = styles.codeBlock;
const codeText = styles.codeText;
const comparisonRow = styles.comparisonRow;
const compItem = styles.compItem;
const compTitle = styles.compTitle;
const compText = styles.compText;
const note = styles.note;