import React from 'react';
import { Text, StyleSheet } from 'react-native';

export default function HighlightedText({ word, children }) {
  return (
    <Text>
      <Text style={styles.highlight}>{word}</Text>
      {children}
    </Text>
  );
}

const styles = StyleSheet.create({
  highlight: {
    backgroundColor: '#FFF3CD',
    color: '#856404',
    fontWeight: '700',
    paddingHorizontal: 4,
    borderRadius: 4,
  },
});
