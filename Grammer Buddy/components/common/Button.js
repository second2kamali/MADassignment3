import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons'; // icon support

export default function Button({ title, onPress, iconName, type = 'primary' }) {
  const stylesBtn = type === 'primary' ? styles.primary : styles.secondary;

  return (
    <TouchableOpacity style={[stylesBtn, styles.button]} onPress={onPress}>
      {iconName && <MaterialCommunityIcons name={iconName} size={20} color={type === 'primary' ? '#fff' : '#3A6DFF'} style={{ marginRight: 8 }} />}
      <Text style={[styles.text, type === 'secondary' && { color: '#3A6DFF' }]}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 12,
    marginVertical: 8,
  },
  primary: { backgroundColor: '#3A6DFF' },
  secondary: { backgroundColor: '#E6E9F2' },
  text: { color: '#fff', fontWeight: '700', fontSize: 16 },
});
