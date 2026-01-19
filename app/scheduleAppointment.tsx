import AsyncStorage from '@react-native-async-storage/async-storage';
import DateTimePicker from '@react-native-community/datetimepicker';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useEffect, useState } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import {
  Alert,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import api from './api/axiosConfig';
import {
  registerForPushNotificationsAsync,
  scheduleAppointmentNotifications
} from './notificationService';

// Top 10 most common specializations
const specializations = [
  'Cardiology', 'Dermatology', 'Neurology', 'Orthopedics',
  'Pediatrics', 'Psychiatry', 'General Medicine',
  'Gynecology', 'Ophthalmology', 'ENT'
];

// Time slots for appointment
const timeSlots = [
  '08:00 AM','09:00 AM','10:00 AM','11:00 AM','12:00 PM',
  '01:00 PM','02:00 PM','03:00 PM','04:00 PM','05:00 PM','06:00 PM','06:30 PM', '07:00 PM', '07:30 PM',
  '08:00 PM', '08:30 PM', '09:00 PM', '09:30 PM', '10:00 PM', '10:30 PM',
  '11:00 PM', '11:30 PM', '12:00 AM'
];

// Reminder options
const reminderOptions = ['10m', '30m', '1h', '1d'];

export default function ScheduleAppointment() {
  const { appointment: appointmentParam } = useLocalSearchParams() as any;
  const [userId, setUserId] = useState<string | null>(null);

  const [selectedSpecialization, setSelectedSpecialization] = useState('');
  const [date, setDate] = useState<Date | null>(null);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [selectedTime, setSelectedTime] = useState('');
  const [notes, setNotes] = useState('');
  const [reminders, setReminders] = useState<string[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);

  // ✅ Request notification permissions on mount
  useEffect(() => {
    registerForPushNotificationsAsync();
  }, []);

  // ---------------- Load user ID ----------------
  useEffect(() => {
    const loadUserId = async () => {
      const id = await AsyncStorage.getItem('userId');
      setUserId(id);
    };
    loadUserId();
  }, []);

  // ---------------- Load appointment param for editing ----------------
  useEffect(() => {
    if (appointmentParam) {
      try {
        const appt = JSON.parse(appointmentParam);
        setEditingId(appt._id || appt.id || null);
        setSelectedSpecialization(appt.specialization || '');
        if (appt.date) {
  const [y, m, d] = appt.date.split('-').map(Number);
  setDate(new Date(y, m - 1, d)); // local date, no timezone shift
}
        setSelectedTime(appt.time || '');
        setReminders(appt.reminders || []);
        setNotes(appt.notes || '');
      } catch (e) {
        console.warn('Failed to parse appointment param', e);
      }
    }
  }, [appointmentParam]);

  // ---------------- Mobile date picker handler ----------------
  const handleDateChange = (event: any, selected: Date | undefined) => {
    setShowDatePicker(false);
    if (selected) setDate(selected);
  };

  const toggleReminder = (option: string) => {
    setReminders(prev => prev.includes(option) ? prev.filter(r => r !== option) : [...prev, option]);
  };

  // ---------------- Save or Update appointment ----------------
  const handleSave = async () => {
    if (!selectedSpecialization || !date || !selectedTime) {
      Alert.alert('Missing Fields', 'Please select specialization, date, and time.');
      return;
    }
    if (!userId) {
      Alert.alert('Not logged in', 'User not found. Please login again.');
      return;
    }

    const payload = {
      userId,
      specialization: selectedSpecialization,
      date: `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`,

      time: selectedTime,
      reminders,
      notes
    };

    try {
      let savedAppointment;

      if (editingId) {
        // ✅ UPDATE: First cancel old notifications if editing
        const response = await api.put(`/appointments/${editingId}`, payload);
        savedAppointment = response.data.appointment;
        Alert.alert('Updated', 'Appointment updated successfully!');
      } else {
        // ✅ CREATE: Save new appointment
        const response = await api.post('/appointments', payload);
        savedAppointment = response.data.appointment;
        Alert.alert('Saved', 'Appointment scheduled successfully!');
      }

      // ✅ Schedule notifications and get notification IDs
      const notificationIds = await scheduleAppointmentNotifications(savedAppointment);
      
      // ✅ Update appointment with notification IDs
      if (notificationIds.length > 0) {
        await api.put(`/appointments/${savedAppointment._id}`, {
          ...payload,
          notificationIds
        });
        console.log('Notifications scheduled:', notificationIds);
      }

      // Clear form
      setEditingId(null);
      setSelectedSpecialization('');
      setDate(null);
      setSelectedTime('');
      setReminders([]);
      setNotes('');

      // Navigate back to Your Appointments page
      router.push('/YourAppointments');
    } catch (err) {
      console.error('Save appointment failed:', err);
      Alert.alert('Error', 'Failed to save appointment.');
    }
  };

  // ---------------- Cancel and go back ----------------
  const handleCancel = () => {
    router.back();
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>
        {editingId ? 'Edit Appointment' : 'Schedule New Appointment'}
      </Text>

      <Text style={styles.label}>Select Specialization *</Text>
      <View style={styles.dropdownContainer}>
        {specializations.map(spec => (
          <TouchableOpacity
            key={spec}
            style={[styles.dropdownItem, selectedSpecialization === spec && styles.selectedItem]}
            onPress={() => setSelectedSpecialization(spec)}
          >
            <Text style={[styles.dropdownText, selectedSpecialization === spec && styles.selectedText]}>{spec}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.label}>Select Date *</Text>
      {Platform.OS === 'web' ? (
        <DatePicker
          selected={date}
          onChange={(d: Date) => setDate(d)}
          dateFormat="yyyy-MM-dd"
          placeholderText="Select Appointment Date"
          className="web-datepicker"
        />
      ) : (
        <>
          <TouchableOpacity style={styles.dateBtn} onPress={() => setShowDatePicker(true)}>
            <Text style={styles.dateText}>{date ? date.toDateString() : 'Select Appointment Date'}</Text>
          </TouchableOpacity>
          {showDatePicker && (
            <DateTimePicker value={date || new Date()} mode="date" display="default" onChange={handleDateChange} />
          )}
        </>
      )}

      <Text style={styles.label}>Select Time *</Text>
      <View style={styles.dropdownContainer}>
        {timeSlots.map(time => (
          <TouchableOpacity 
            key={time} 
            style={[styles.dropdownItem, selectedTime === time && styles.selectedItem]} 
            onPress={() => setSelectedTime(time)}
          >
            <Text style={[styles.dropdownText, selectedTime === time && styles.selectedText]}>{time}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.label}>Reminders (optional)</Text>
      <Text style={styles.helperText}>
        Select when you want to be notified before your appointment
      </Text>
      <View style={styles.dropdownContainer}>
        {reminderOptions.map(reminder => (
          <TouchableOpacity 
            key={reminder} 
            style={[styles.dropdownItem, reminders.includes(reminder) && styles.selectedItem]} 
            onPress={() => toggleReminder(reminder)}
          >
            <Text style={[styles.dropdownText, reminders.includes(reminder) && styles.selectedText]}>{reminder}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.label}>Notes (optional)</Text>
      <TextInput 
        style={[styles.input, { height: 80 }]} 
        placeholder="Write notes..." 
        value={notes} 
        onChangeText={setNotes} 
        multiline 
      />

      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.cancelBtn} onPress={handleCancel}>
          <Text style={styles.cancelText}>Cancel</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
          <Text style={styles.saveText}>{editingId ? 'Update Appointment' : 'Schedule Appointment'}</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: '#f9f9f9', flexGrow: 1 },
  header: { fontSize: 22, fontWeight: 'bold', color: '#1e3a8a', marginBottom: 20 },
  label: { fontSize: 15, color: '#374151', marginTop: 10, marginBottom: 5, fontWeight: '600' },
  helperText: { fontSize: 13, color: '#6b7280', marginBottom: 8, fontStyle: 'italic' },
  dropdownContainer: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 15 },
  dropdownItem: { padding: 10, borderRadius: 10, backgroundColor: '#e5e7eb', marginRight: 10, marginBottom: 10 },
  selectedItem: { backgroundColor: '#1e3a8a' },
  dropdownText: { color: '#111' },
  selectedText: { color: '#fff', fontWeight: '600' },
  dateBtn: { backgroundColor: '#e5e7eb', padding: 12, borderRadius: 10, alignItems: 'center', width: '100%' },
  dateText: { color: '#111827' },
  input: { backgroundColor: '#fff', padding: 12, borderRadius: 10, borderWidth: 1, borderColor: '#ddd', width: '100%' },
  buttonRow: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    marginTop: 25,
    gap: 10,
  },
  cancelBtn: { 
    backgroundColor: '#6b7280', 
    padding: 15, 
    borderRadius: 10, 
    alignItems: 'center',
    flex: 1,
  },
  cancelText: { color: '#fff', fontWeight: '600', fontSize: 16 },
  saveBtn: { 
    backgroundColor: '#1e3a8a', 
    padding: 15, 
    borderRadius: 10, 
    alignItems: 'center',
    flex: 1,
  },
  saveText: { color: '#fff', fontWeight: '600', fontSize: 16 },
});