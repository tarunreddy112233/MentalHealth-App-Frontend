import { StyleSheet, Text, TouchableOpacity } from 'react-native';

export default function SecondaryButton({ title, onPress }: { title: string; onPress: () => void }) {
  return (
    <TouchableOpacity style={styles.backBtn} onPress={onPress}>
      <Text style={styles.backText}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  backBtn: {
    backgroundColor: '#6b7280',
    padding: 12,
    borderRadius: 10,
    width: '90%',
    alignItems: 'center',
    marginTop: 10,
    cursor: 'pointer',
  },
  backText: { color: '#fff', fontWeight: '600', fontSize: 16 },
});
