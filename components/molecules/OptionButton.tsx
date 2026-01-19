import React from 'react';
import { Pressable, StyleSheet } from 'react-native';
import TextAtom from '../atoms/TextAtom';

interface OptionButtonProps {
  title: string;
  onPress: () => void | Promise<void>;
  isLogout?: boolean;
}

export default function OptionButton({ title, onPress, isLogout }: OptionButtonProps) {
  return (
    <Pressable
      style={[styles.button, isLogout && styles.logoutButton]}
      onPress={onPress}
    >
      <TextAtom style={[styles.text, isLogout && styles.logoutText]}>{title}</TextAtom>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#1e3a8a', // same as PrimaryButton
    paddingVertical: 14,
    borderRadius: 10,
    marginBottom: 12,
    alignItems: 'center',
  },
  text: {
    color: '#fff', // white text for normal button
    fontSize: 16,
    fontWeight: '600',
  },
  logoutButton: {
    backgroundColor: '#dc2626', // red background for logout
  },
  logoutText: {
    color: '#fff', // white text for logout too
  },
});
