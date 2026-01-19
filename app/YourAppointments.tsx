import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import api from './api/axiosConfig';
import { cancelAppointmentNotifications } from './notificationService';

type Appointment = {
  _id: string;
  id: string;
  specialization: string;
  date: string;
  time: string;
  reminders: string[];
  notes: string;
  notificationIds?: string[]; // ✅ NEW: notification IDs
};

export default function YourAppointments() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    try {
      setLoading(true);
      const userId = await AsyncStorage.getItem('userId');
      if (!userId) {
        setAppointments([]);
        return;
      }
      const res = await api.get(`/appointments/${userId}`);
      const appts = res.data.appointments || [];
      const normalized = appts.map((a: any) => ({
        id: a._id || a.id,
        _id: a._id || a.id,
        ...a,
      }));
      setAppointments(normalized);
    } catch (err) {
      console.error('Error fetching appointments:', err);
      Alert.alert('Error', 'Failed to load appointments.');
    } finally {
      setLoading(false);
    }
  };

//   const formatTime24to12 = (time24: string) => {
//     if (!time24) return 'Unknown';
//     const parts = time24.split(':');
//     if (parts.length < 2) return time24;

//     const hour = parseInt(parts[0], 10);
//     const minute = parseInt(parts[1], 10);
//     const ampm = hour >= 12 ? 'PM' : 'AM';
//     const h = hour % 12 || 12;
//     return `${h}:${minute.toString().padStart(2, '0')} ${ampm}`;
//   };
const formatTime = (time: string): string => {
  if (!time) return "Unknown";

  // If backend sends: "7:30 PM"
  if (time.toLowerCase().includes("am") || time.toLowerCase().includes("pm")) {
    return time; // Already correct format
  }

  // If backend ever sends "19:30"
  const [hourStr, minuteStr] = time.split(':');
  const hour = parseInt(hourStr, 10);
  const minute = parseInt(minuteStr, 10);

  const ampm = hour >= 12 ? "PM" : "AM";
  const h = hour % 12 || 12;

  return `${h}:${minute.toString().padStart(2, "0")} ${ampm}`;
};


//   const formatTime = (time: string | string[]): string => {
//     if (Array.isArray(time)) {
//       return time[0];
//     } else if (typeof time === 'string') {
//       if (time.includes(':')) return formatTime24to12(time.split('.')[0]);
//       return time.charAt(0).toUpperCase() + time.slice(1);
//     }
//     return '';
//   };

  const handleDeleteAppointment = async (id: string, notificationIds?: string[]) => {
    try {
      // ✅ Cancel all scheduled notifications for this appointment
      if (notificationIds && notificationIds.length > 0) {
        await cancelAppointmentNotifications(notificationIds);
        console.log('Cancelled notifications:', notificationIds);
      }

      // Remove from UI
      setAppointments((prev) => prev.filter((a) => a.id !== id));
      
      // Delete from backend
      await api.delete(`/appointments/${id}`);
      
      Alert.alert('Success', 'Appointment and reminders deleted successfully!');
    } catch (err) {
      console.error('Error deleting appointment:', err);
      Alert.alert('Error', 'Failed to delete appointment.');
      fetchAppointments();
    }
  };

  const handleEditAppointment = async (appt: Appointment) => {
    // ✅ Cancel existing notifications before editing
    if (appt.notificationIds && appt.notificationIds.length > 0) {
      await cancelAppointmentNotifications(appt.notificationIds);
      console.log('Cancelled old notifications for editing:', appt.notificationIds);
    }

    router.push({
      pathname: '/scheduleAppointment',
      params: { appointment: JSON.stringify(appt) },
    });
  };

  // ✅ Format reminder display
  const formatReminder = (reminder: string): string => {
    const value = parseInt(reminder);
    const unit = reminder.replace(/\d+/g, '').toLowerCase();
    
    const unitMap: { [key: string]: string } = {
      'm': value === 1 ? 'min' : 'mins',
      'h': value === 1 ? 'hour' : 'hours',
      'd': value === 1 ? 'day' : 'days',
    };
    
    return `${value}${unitMap[unit] || unit}`;
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Your Appointments</Text>

      <TouchableOpacity
        style={styles.scheduleButton}
        onPress={() => router.push('/scheduleAppointment')}
      >
        <Text style={styles.scheduleButtonText}>+ Schedule New Appointment</Text>
      </TouchableOpacity>

      {loading ? (
        <Text style={styles.loadingText}>Loading appointments...</Text>
      ) : appointments.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No appointments scheduled yet.</Text>
          <Text style={styles.emptySubtext}>
            Tap the button above to schedule your first appointment.
          </Text>
        </View>
      ) : (
        <ScrollView style={styles.scrollArea} showsVerticalScrollIndicator>
          {appointments.map((appt) => (
            <View key={appt.id} style={styles.appointmentCard}>
              <View style={styles.cardHeader}>
                <Text style={styles.specializationText}>{appt.specialization}</Text>
              </View>

              <View style={styles.cardBody}>
                <Text style={styles.detailText}>
                  📅 Date: <Text style={styles.boldText}>{appt.date}</Text>
                </Text>
                <Text style={styles.detailText}>
                  🕐 Time: <Text style={styles.boldText}>{formatTime(appt.time)}</Text>
                </Text>

                {appt.reminders && appt.reminders.length > 0 && (
                  <View style={styles.reminderContainer}>
                    <Text style={styles.detailText}>
                      🔔 Reminders: 
                    </Text>
                    <View style={styles.reminderBadges}>
                      {appt.reminders.map((reminder, index) => (
                        <View key={index} style={styles.reminderBadge}>
                          <Text style={styles.reminderBadgeText}>
                            {formatReminder(reminder)} before
                          </Text>
                        </View>
                      ))}
                    </View>
                  </View>
                )}

                {appt.notes && (
                  <View style={styles.notesContainer}>
                    <Text style={styles.notesLabel}>Notes:</Text>
                    <Text style={styles.notesText}>{appt.notes}</Text>
                  </View>
                )}
              </View>

              <View style={styles.buttonRow}>
                <TouchableOpacity
                  style={[styles.actionButton, styles.editButton]}
                  onPress={() => handleEditAppointment(appt)}
                >
                  <Text style={styles.actionButtonText}>Edit</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.actionButton, styles.deleteButton]}
                  onPress={() => handleDeleteAppointment(appt.id, appt.notificationIds)}
                >
                  <Text style={styles.actionButtonText}>Delete</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9f9f9',
    padding: 20,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1e3a8a',
    marginBottom: 20,
  },
  scheduleButton: {
    backgroundColor: '#1e3a8a',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 20,
  },
  scheduleButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
  loadingText: {
    textAlign: 'center',
    color: '#6b7280',
    marginTop: 20,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  emptyText: {
    fontSize: 18,
    color: '#6b7280',
    textAlign: 'center',
    marginBottom: 10,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#9ca3af',
    textAlign: 'center',
  },
  scrollArea: {
    flex: 1,
  },
  appointmentCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  cardHeader: {
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
    paddingBottom: 10,
    marginBottom: 12,
  },
  specializationText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1e3a8a',
  },
  cardBody: {
    marginBottom: 15,
  },
  detailText: {
    fontSize: 15,
    color: '#374151',
    marginBottom: 8,
  },
  boldText: {
    fontWeight: '600',
    color: '#111827',
  },
  reminderContainer: {
    marginTop: 4,
  },
  reminderBadges: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 6,
    gap: 8,
  },
  reminderBadge: {
    backgroundColor: '#dbeafe',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#3b82f6',
  },
  reminderBadgeText: {
    fontSize: 12,
    color: '#1e40af',
    fontWeight: '600',
  },
  notesContainer: {
    marginTop: 8,
    backgroundColor: '#f1f5f9',
    padding: 10,
    borderRadius: 8,
  },
  notesLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1e3a8a',
    marginBottom: 4,
  },
  notesText: {
    fontSize: 14,
    color: '#4b5563',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 10,
  },
  actionButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  editButton: {
    backgroundColor: '#1e3a8a',
  },
  deleteButton: {
    backgroundColor: '#dc2626',
  },
  actionButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },
});