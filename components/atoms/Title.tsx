import { StyleSheet, Text } from 'react-native';

export default function Title({ text }: { text: string }) {
  return <Text style={styles.title}>{text}</Text>;
}

const styles = StyleSheet.create({
  title: {
    fontSize: 28,
    textAlign: 'center',
    fontWeight: '700',
    color: '#1e3a8a',
    marginBottom: 8,
  },
});
