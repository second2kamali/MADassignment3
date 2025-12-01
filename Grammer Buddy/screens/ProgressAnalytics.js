import React from 'react';
import { View, StyleSheet, Text } from 'react-native';

export default function ProgressAnalytics() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Progress Analytics Screen</Text>
      <Text>Track your learning journey here! 📊</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  text: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
});