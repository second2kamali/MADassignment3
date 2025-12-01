import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function ErrorItem({ word, suggestion }) {
  return (
    <View style={styles.container}>
      <Text style={styles.word}>{word}</Text>
      <Text style={styles.suggestion}>Did you mean: {suggestion}?</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFEAEA',
    padding: 10,
    borderRadius: 12,
    marginVertical: 4,
  },
  word: {
    color: '#D32F2F',
    fontWeight: '700',
    fontSize: 16,
  },
  suggestion: {
    color: '#333',
    fontSize: 14,
    marginTop: 2,
  },
});
