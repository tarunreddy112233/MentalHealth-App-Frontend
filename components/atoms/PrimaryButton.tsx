import { StyleSheet, Text, TouchableOpacity } from 'react-native';

export default function PrimaryButton({ title, onPress }: { title: string; onPress: () => void }) {
  return (
    <TouchableOpacity style={styles.addBtn} onPress={onPress}>
      <Text style={styles.addText}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  addBtn: {
    backgroundColor: '#1e3a8a',
    padding: 16,
    borderRadius: 10,
    marginTop: 25,
    width: '90%',
    alignItems: 'center',
    cursor: 'pointer',
  },
  addText: { color: '#fff', fontWeight: '600', fontSize: 16 },
});
