// molecules/MedicationItem.tsx
import { Feather } from '@expo/vector-icons';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

type Medication = {
  _id: string;
  drugName: string;
  dosage: string;
  time: string | string[];
};

type Props = {
  item: Medication;
  onEdit: (item: Medication) => void;
  onDelete: (id: string) => void;
};

export default function MedicationItem({ item, onEdit, onDelete }: Props) {
  const displayTime = Array.isArray(item.time)
    ? item.time.join(', ')
    : item.time;

  return (
    <View style={styles.card}>
      <View style={styles.textContainer}>
        <Text style={styles.title}>{item.drugName}</Text>
        <Text style={styles.subtitle}>{item.dosage} - {displayTime}</Text>
      </View>

      <View style={styles.actionsContainer}>
        <Pressable onPress={() => onEdit(item)} style={styles.iconWrapper}>
          <Feather name="edit" size={22} color="#2563eb" />
        </Pressable>

        <Pressable onPress={() => onDelete(item._id)} style={styles.iconWrapper}>
          <Feather name="trash-2" size={22} color="#dc2626" />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    width: '100%',
  },
  textContainer: { flex: 1, marginRight: 10 },
  title: { fontSize: 16, fontWeight: '600' },
  subtitle: { color: '#555', marginTop: 4 },
  actionsContainer: { flexDirection: 'row' },
  iconWrapper: { marginLeft: 12, padding: 10, borderRadius: 6 },
});
