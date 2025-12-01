import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function Card({ title, iconName, onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      {iconName && <MaterialCommunityIcons name={iconName} size={32} color="#3A6DFF" />}
      <Text style={styles.title}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '48%',
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 18,
    alignItems: 'center',
    marginVertical: 10,
    elevation: 4,
  },
  title: { fontSize: 15, fontWeight: '600', marginTop: 10, textAlign: 'center' },
});
