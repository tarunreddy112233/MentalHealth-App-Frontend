// organisms/MedicationList.tsx
import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import MedicationItem from '../molecules/MedicationItem';

type Medication = {
  _id: string;
  drugName: string;
  dosage: string;
  time: string | string[];
};

type Props = {
  data: Medication[];
  onEdit: (item: Medication) => void;
  onDelete: (id: string) => void;
};

export default function MedicationList({ data, onEdit, onDelete }: Props) {
  return (
    <View style={styles.wrap}>
      {data.length === 0 ? (
        <Text style={styles.empty}>No medications added yet.</Text>
      ) : (
        <FlatList
          data={data}
          keyExtractor={(item) => item._id}
          renderItem={({ item }) => (
            <MedicationItem item={item} onEdit={onEdit} onDelete={onDelete} />
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { width: '100%' },
  empty: { textAlign: 'center', marginTop: 10, color: '#777' }
});
