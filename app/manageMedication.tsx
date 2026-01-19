import AsyncStorage from '@react-native-async-storage/async-storage';
import { router, useFocusEffect } from 'expo-router';
import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import api from '../app/api/axiosConfig';

// atoms
import PrimaryButton from '../components/atoms/PrimaryButton';
import SecondaryButton from '../components/atoms/SecondaryButton';
import Title from '../components/atoms/Title';

// organisms
import DeleteMedicationModal from '../components/organisms/DeleteMedicationModal';
import MedicationList from '../components/organisms/MedicationList';

type Medication = {
  _id: string;
  drugName: string;
  dosage: string;
  time: string | string[];
};

export default function ManageMedication() {
  const [medications, setMedications] = useState<Medication[]>([]);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedMedId, setSelectedMedId] = useState<string | null>(null);

  const fetchMedications = async () => {
    const userId = await AsyncStorage.getItem('userId');
    if (!userId) return;

    const res = await api.get(`/medications/${userId}`);
    setMedications(res.data.medications);
  };

  useFocusEffect(
    React.useCallback(() => {
      fetchMedications();
    }, [])
  );

  const handleEdit = (item: Medication) => {
    router.push({
      pathname: '/addMedication',
      params: { medData: JSON.stringify(item) },
    });
  };

  const handleDeletePress = (id: string) => {
    setSelectedMedId(id);
    setShowDeleteModal(true);
  };

  const handleConfirmDelete = async () => {
    if (!selectedMedId) return;

    await api.delete(`/medications/${selectedMedId}`);
    setMedications(prev => prev.filter(m => m._id !== selectedMedId));

    setShowDeleteModal(false);
    setSelectedMedId(null);
  };

  return (
    <View style={styles.container}>
      <Title text="Manage Your Medications" />

      <MedicationList
        data={medications}
        onEdit={handleEdit}
        onDelete={handleDeletePress}
      />

      <PrimaryButton title="Add Medication" onPress={() => router.push('/addMedication')} />
      <SecondaryButton title="Back" onPress={() => router.replace('/home')} />

      <DeleteMedicationModal
        visible={showDeleteModal}
        onCancel={() => setShowDeleteModal(false)}
        onConfirm={handleConfirmDelete}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, alignItems: 'center', backgroundColor: '#f9fafb' },
});
