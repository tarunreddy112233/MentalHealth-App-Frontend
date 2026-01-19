import AsyncStorage from '@react-native-async-storage/async-storage';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Alert, ScrollView, StyleSheet, View } from 'react-native';
import api from '../app/api/axiosConfig';

// atoms
import PrimaryButton from '../components/atoms/PrimaryButton';
import SecondaryButton from '../components/atoms/SecondaryButton';
import Title from '../components/atoms/Title';

// organisms
import AddMedicationForm from '../components/organisms/AddMedicationForm';

export default function AddMedicationScreen() {
  const params = useLocalSearchParams();
  const [editingId, setEditingId] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    drugName: '',
    dosage: '',
    type: '',
    time: [] as string[],
    startDate: '',
    endDate: '',
    notes: '',
  });

  // Fill form during editing
  useEffect(() => {
    if (params.medData) {
      const med = JSON.parse(params.medData as string);

      setFormData({
        drugName: med.drugName || '',
        dosage: med.dosage || '',
        type: med.type || '',
        time: Array.isArray(med.time) ? med.time : [med.time],
        startDate: med.startDate ? med.startDate.split('T')[0] : '',
        endDate: med.endDate ? med.endDate.split('T')[0] : '',
        notes: med.notes || '',
      });

      setEditingId(med._id);
    }
  }, [params.medData]);

  const handleSave = async () => {
    const { drugName, dosage, type, time } = formData;

    if (!drugName || !dosage || !type || time.length === 0) {
      Alert.alert('Missing Fields', 'Please fill in all required fields.');
      return;
    }

    const userId = await AsyncStorage.getItem('userId');
    if (!userId) {
      Alert.alert('Error', 'User not logged in ❌');
      return;
    }

    const payload = {
      userId,
      ...formData,
    };

    try {
      if (editingId) {
        await api.put(`/medications/${editingId}`, payload);
        Alert.alert('Success', 'Medication updated!');
      } else {
        await api.post('/medications', payload);
        Alert.alert('Success', 'Medication added!');
      }

      router.replace('/manageMedication');
    } catch (err) {
      console.error('Save failed:', err);
      Alert.alert('Error', 'Failed to save! Try again.');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Title text={editingId ? 'Edit Medication' : 'Add Medication'} />

      <AddMedicationForm formData={formData} setFormData={setFormData} />

      <View style={styles.buttonContainer}>
        <PrimaryButton
          title={editingId ? 'Update Medication' : 'Save Medication'}
          onPress={handleSave}
        />

        <SecondaryButton title="Cancel" onPress={() => router.back()} />
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { 
    padding: 20,
    backgroundColor: '#f9fafb',
  },

  buttonContainer: {
    width: '100%',
    alignItems: 'center',   // ✅ Forces buttons to center
    justifyContent: 'center',
    marginTop: 20,
  },
});

