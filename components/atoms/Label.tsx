import React from 'react';
import { StyleSheet, Text } from 'react-native';

interface LabelProps {
  text: string;
}

export default function Label({ text }: LabelProps) {
  return <Text style={styles.label}>{text}</Text>;
}

const styles = StyleSheet.create({
  label: {
    fontSize: 15,
    color: '#374151',
    marginTop: 10,
    marginBottom: 5,
  },
});
