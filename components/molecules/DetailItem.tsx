import React from 'react';
import { StyleSheet, View } from 'react-native';
import TextAtom from '../atoms/TextAtom';

interface DetailItemProps {
  label: string;
  value: string;
}

export default function DetailItem({ label, value }: DetailItemProps) {
  return (
    <View style={styles.item}>
      <TextAtom style={styles.label}>{label}</TextAtom>
      <TextAtom>{value || '-'}</TextAtom>
    </View>
  );
}

const styles = StyleSheet.create({
  item: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 0.8,
    borderColor: '#ddd',
  },
  label: { fontWeight: '600', color: '#1e3a8a' },
});
