import React, { useState } from 'react';
import { StyleSheet, TextInput, TouchableOpacity } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function AddScreen() {
  const [content, setContent] = useState('');

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title" style={styles.title}>Create Post</ThemedText>
      
      <TextInput
        style={styles.input}
        placeholder="What's on your mind?"
        placeholderTextColor="#888"
        multiline
        value={content}
        onChangeText={setContent}
      />

      <TouchableOpacity style={styles.imageButton}>
        <IconSymbol name="photo" size={24} color="#0a7ea4" />
        <ThemedText style={styles.imageButtonText}>Add Image</ThemedText>
      </TouchableOpacity>

      <TouchableOpacity style={styles.submitButton}>
        <ThemedText style={styles.submitButtonText}>Post</ThemedText>
      </TouchableOpacity>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 60,
  },
  title: {
    marginBottom: 20,
  },
  input: {
    height: 150,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    textAlignVertical: 'top',
    marginBottom: 20,
    color: '#000',
  },
  imageButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#e1f5fe',
    borderRadius: 8,
    marginBottom: 20,
    alignSelf: 'flex-start',
  },
  imageButtonText: {
    marginLeft: 8,
    color: '#0a7ea4',
    fontWeight: '600',
  },
  submitButton: {
    backgroundColor: '#0a7ea4',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
