import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

export default function SuggestionButton({ suggestion, onPress }) {
  return (
    <TouchableOpacity style={styles.button} onPress={onPress}>
      <Text style={styles.text}>{suggestion}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#D1E7DD',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 12,
    marginTop: 4,
    alignSelf: 'flex-start',
  },
  text: {
    color: '#0F5132',
    fontWeight: '600',
  },
});
