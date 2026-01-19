// app/home.tsx
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router, useFocusEffect, useNavigation } from 'expo-router';
import React, { useEffect, useLayoutEffect, useState } from 'react';
import {
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import api from './api/axiosConfig';

type Medication = {
  _id: string;
  drugName: string;
  dosage: string;
  time: string | string[];
  startDate?: string;
  endDate?: string;
};

type Appointment = {
  _id: string;
  date: string; // 'YYYY-MM-DD'
  time: string; // '08:00 AM'
  specialization: string;
};

export default function HomeScreen() {
  const [todaysMeds, setTodaysMeds] = useState<Medication[]>([]);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [appointmentsByDate, setAppointmentsByDate] = useState<{ [date: string]: Appointment[] }>({});
  const [userName, setUserName] = useState<string>('');
  const [takenState, setTakenState] = useState<{ [key: string]: string[] }>({});
  const [selectedDateAppointments, setSelectedDateAppointments] = useState<Appointment[] | null>(null);
  const [calendarVisible, setCalendarVisible] = useState(true); // not strictly required but handy later

  // Calendar controls
  const now = new Date();
  const [displayYear, setDisplayYear] = useState<number>(now.getFullYear());
  const [displayMonth, setDisplayMonth] = useState<number>(now.getMonth()); // 0-11

  const navigation = useNavigation();

  const getTodayKey = () => new Date().toISOString().split('T')[0];

  /** Load user & today's taken medications */
  useEffect(() => {
    const loadUserAndMedications = async () => {
      const name = await AsyncStorage.getItem('userName');
      const userId = await AsyncStorage.getItem('userId');
      if (name) setUserName(name);

      if (userId) {
        const todayKey = getTodayKey();
        const stored = await AsyncStorage.getItem(`takenMedications_${userId}`);
        const allData = stored ? JSON.parse(stored) : {};
        setTakenState(allData[todayKey] || {});
      }
    };
    loadUserAndMedications();
  }, []);

  /** Fetch appointments from backend and group by date */
  const fetchAppointments = async () => {
    try {
      const userId = await AsyncStorage.getItem('userId');
      if (!userId) return;
      const res = await api.get(`/appointments/${userId}`);
      const data: Appointment[] = res.data.appointments || [];
      setAppointments(data);

      // group by date
      const grouped: { [date: string]: Appointment[] } = {};
      data.forEach(a => {
        if (!grouped[a.date]) grouped[a.date] = [];
        grouped[a.date].push(a);
      });
      setAppointmentsByDate(grouped);
    } catch (err) {
      console.error('Appointment fetch error:', err);
    }
  };

  /** Fetch today's meds (unchanged logic, but using medications endpoint) */
  const fetchTodaysMedications = async () => {
    try {
      const userId = await AsyncStorage.getItem('userId');
      if (!userId) return;

      const res = await api.get(`/medications/${userId}`);
      const meds: Medication[] = res.data.medications;

      const today = new Date();
      const todayStr = today.toISOString().split('T')[0];
      const filtered = meds.filter(med => {
        if (!med.startDate && !med.endDate) return false;
        const start = med.startDate ? new Date(med.startDate) : null;
        const end = med.endDate ? new Date(med.endDate) : null;
        const current = new Date(todayStr);
        if (start && end) return current >= start && current <= end;
        else if (start && !end) return current.getTime() === start.getTime();
        else if (!start && end) return current.getTime() === end.getTime();
        return false;
      });

      const order = ['morning', 'afternoon', 'evening', 'night'];
      const sorted = filtered.sort((a, b) => {
        const aTime = Array.isArray(a.time) ? a.time[0] : a.time;
        const bTime = Array.isArray(b.time) ? b.time[0] : b.time;
        return order.indexOf(aTime.toLowerCase()) - order.indexOf(bTime.toLowerCase());
      });

      setTodaysMeds(sorted);
    } catch (err) {
      console.error('Error fetching today medications:', err);
    }
  };

  // refresh when screen is focused
  useFocusEffect(
    React.useCallback(() => {
      fetchTodaysMedications();
      fetchAppointments();
    }, [])
  );

  /** Mark medication as taken */
  const markMedicationAsTaken = async (medId: string, time: string) => {
    const userId = await AsyncStorage.getItem('userId');
    if (!userId) return;

    const todayKey = getTodayKey();

    setTakenState(prev => {
      const updated = { ...prev };
      const medTimes = updated[medId] || [];
      if (!medTimes.includes(time)) updated[medId] = [...medTimes, time];

      AsyncStorage.getItem(`takenMedications_${userId}`).then(stored => {
        const allData = stored ? JSON.parse(stored) : {};
        const todayData = allData[todayKey] || {};
        todayData[medId] = updated[medId];
        allData[todayKey] = todayData;
        AsyncStorage.setItem(`takenMedications_${userId}`, JSON.stringify(allData));
      });

      return updated;
    });
  };

  /** Header Profile Icon (unchanged) */
  const userInitial = userName ? userName.charAt(0).toUpperCase() : 'U';
  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <TouchableOpacity style={styles.profileButton} onPress={() => router.push('/profile')}>
          <Text style={styles.profileLetter}>{userInitial}</Text>
        </TouchableOpacity>
      ),
    });
  }, [navigation, userInitial]);

  /** Logout (unchanged) */
  const handleLogout = async () => {
    await AsyncStorage.multiRemove(['userId', 'userName', 'token']);
    router.replace('/');
  };

  /** Calendar helpers */
  const monthNames = [
    'January','February','March','April','May','June',
    'July','August','September','October','November','December'
  ];

  const goPrevMonth = () => {
    if (displayMonth === 0) {
      setDisplayMonth(11);
      setDisplayYear(y => y - 1);
    } else {
      setDisplayMonth(m => m - 1);
    }
  };
  const goNextMonth = () => {
    if (displayMonth === 11) {
      setDisplayMonth(0);
      setDisplayYear(y => y + 1);
    } else {
      setDisplayMonth(m => m + 1);
    }
  };

  // Build calendar grid for displayed month/year
  const buildCalendarGrid = () => {
    const year = displayYear;
    const month = displayMonth; // 0-11
    const firstDayOfWeek = new Date(year, month, 1).getDay(); // 0-6
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const rows: React.ReactNode[] = [];
    let cells: React.ReactNode[] = [];

    // leading blanks (white spaces)
    for (let i = 0; i < firstDayOfWeek; i++) {
      cells.push(<View key={`blank-${i}`} style={styles.emptySpace} />);
    }

    const todayStr = new Date().toISOString().split('T')[0];

    for (let day = 1; day <= daysInMonth; day++) {
      const dayStr =
        `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      const isToday = dayStr === todayStr;
      const appts = appointmentsByDate[dayStr] || [];
      const isAppointmentDay = appts.length > 0;

      cells.push(
        <TouchableOpacity
          key={dayStr}
          style={[
            styles.dayCell,
            isAppointmentDay && styles.appointmentDay,
            isToday && styles.todayOutline,
          ]}
          onPress={() => {
            if (isAppointmentDay) {
              setSelectedDateAppointments(appts);
            }
          }}
          activeOpacity={isAppointmentDay ? 0.7 : 1}
        >
          <Text style={styles.dayText}>{day}</Text>

          {/* badge dots */}
          {isAppointmentDay && (
            <View style={styles.badgeRow}>
              {appts.slice(0, 3).map((_, i) => (
                <View key={i} style={styles.badgeDot} />
              ))}
              {appts.length > 3 && (
                <Text style={styles.moreBadge}>+{appts.length - 3}</Text>
              )}
            </View>
          )}
        </TouchableOpacity>
      );

      if (cells.length === 7) {
        rows.push(<View key={`row-${day}`} style={styles.weekRow}>{cells}</View>);
        cells = [];
      }
    }

    // trailing blanks (white space) so last row has 7 columns
    if (cells.length > 0) {
      while (cells.length < 7) {
        cells.push(<View key={`trail-${cells.length}`} style={styles.emptySpace} />);
      }
      rows.push(<View key="last-row" style={styles.weekRow}>{cells}</View>);
      cells = [];
    }

    return rows;
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ alignItems: 'center', paddingBottom: 30 }}>
      <Text style={styles.title}>Welcome, {userName || 'User'}</Text>

      {/* Calendar card */}
      <View style={styles.calendarCard}>
        <Text style={styles.sectionTitle}>Your Appointments Calendar</Text>

        {/* Month nav (Option B: below title) */}
        <View style={styles.monthNavRow}>
          <TouchableOpacity onPress={goPrevMonth} style={styles.monthNavBtn}>
            <Text style={styles.monthNavText}>‹</Text>
          </TouchableOpacity>

          <Text style={styles.monthLabel}>{monthNames[displayMonth]} {displayYear}</Text>

          <TouchableOpacity onPress={goNextMonth} style={styles.monthNavBtn}>
            <Text style={styles.monthNavText}>›</Text>
          </TouchableOpacity>
        </View>

        {/* Week header */}
        <View style={styles.calendarHeaderRow}>
          {['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(d => (
            <Text key={d} style={styles.calendarHeaderText}>{d}</Text>
          ))}
        </View>

        {/* Calendar grid */}
        {buildCalendarGrid()}
      </View>

      {/* Appointment details modal (shows list of appointments for the selected date) */}
      <Modal visible={!!selectedDateAppointments} transparent animationType="fade" onRequestClose={() => setSelectedDateAppointments(null)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>Appointments</Text>

            {selectedDateAppointments?.map((a) => (
              <View key={a._id} style={styles.appointmentRow}>
                <Text style={styles.appointmentSpec}>{a.specialization}</Text>
                <Text style={styles.appointmentTime}>{a.date} • {a.time}</Text>
              </View>
            ))}

            <TouchableOpacity style={styles.modalButton} onPress={() => setSelectedDateAppointments(null)}>
              <Text style={styles.modalButtonText}>Okay</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Today's Medications (unchanged visual / logic) */}
      <View style={styles.todayContainer}>
        <Text style={styles.sectionTitle}>Today's Medications</Text>

        {todaysMeds.length === 0 ? (
          <Text style={styles.emptyText}>No medications scheduled for today.</Text>
        ) : (
          <ScrollView style={styles.scrollArea} nestedScrollEnabled>
            {todaysMeds.map(item => {
              // normalize times to array of strings
              const times = Array.isArray(item.time)
                ? item.time.map(t => t.charAt(0).toUpperCase() + t.slice(1))
                : [item.time];

              const taken = takenState[item._id] || [];
              const remaining = times.filter(t => !taken.includes(t.toLowerCase()));

              const total = times.length;
              const done = taken.length;
              const progress = total ? done / total : 0;

              return (
                <View key={item._id} style={styles.medCard}>
                  <Text style={styles.medTitle}>{item.drugName}</Text>
                  <Text style={styles.medDetails}>{item.dosage}</Text>

                  <View style={styles.progressContainer}>
                    <View style={styles.progressBarBackground}>
                      <View style={[styles.progressBarFill, { width: `${progress * 100}%` }]} />
                    </View>
                    <Text style={styles.progressText}>
                      {done}/{total} doses taken today
                    </Text>
                  </View>

                  {remaining.length > 0 ? (
                    remaining.map(time => (
                      <TouchableOpacity key={time} style={styles.checkboxButton} onPress={() => markMedicationAsTaken(item._id, time.toLowerCase())}>
                        <Text style={styles.checkboxText}>☐ {time}</Text>
                      </TouchableOpacity>
                    ))
                  ) : (
                    <Text style={{ color: '#16a34a', marginTop: 8 }}>All doses taken ✅</Text>
                  )}
                </View>
              );
            })}
          </ScrollView>
        )}
      </View>

      {/* Navigation Buttons (unchanged) */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.button} onPress={() => router.push('/YourAppointments')}>
          <Text style={styles.buttonText}>Your Appointments</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.button, { marginTop: 15 }]} onPress={() => router.push('/medicalFiles')}>
          <Text style={styles.buttonText}>Go to Medical Files</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.button, { marginTop: 15 }]} onPress={() => router.push('/manageMedication')}>
          <Text style={styles.buttonText}>Manage Medication</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.button, { marginTop: 15 }]} onPress={() => router.push('/ForumScreen')}>
          <Text style={styles.buttonText}>Patient Forum</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

/** Styles */
const styles = StyleSheet.create({
  container: { flex: 1, width: '100%', backgroundColor: '#f9f9f9', padding: 20 },
  title: { fontSize: 22, fontWeight: 'bold', color: '#1e3a8a', marginBottom: 20 },

  /* Calendar */
  calendarCard: {
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    marginBottom: 25,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },

  sectionTitle: { fontSize: 18, fontWeight: '600', color: '#1e3a8a', marginBottom: 10 },

  /* Month nav (Option B) */
  monthNavRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
  monthNavBtn: { paddingHorizontal: 10, paddingVertical: 6 },
  monthNavText: { fontSize: 22, color: '#1e3a8a', fontWeight: '700' },
  monthLabel: { fontSize: 16, fontWeight: '600', marginHorizontal: 8, color: '#374151' },

  calendarHeaderRow: { flexDirection: 'row' },
  calendarHeaderText: {
    flex: 1,
    textAlign: 'center',
    fontWeight: '600',
    color: '#374151',
    marginBottom: 10,
  },
  weekRow: { flexDirection: 'row', marginBottom: 8 },

  dayCell: {
    flex: 1,
    aspectRatio: 1,
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f1f5f9',
    padding: 4,
  },
  emptySpace: {
    flex: 1,
    aspectRatio: 1,
  },
  dayText: { fontSize: 14, color: '#111827' },

  appointmentDay: { backgroundColor: '#dbeafe' },
  todayOutline: { borderWidth: 2, borderColor: '#1e3a8a' },

  /* Badge row under date number for dots / +N */
  badgeRow: { flexDirection: 'row', marginTop: 6, alignItems: 'center' },
  badgeDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#2563eb', marginHorizontal: 2 },
  moreBadge: { marginLeft: 6, fontSize: 11, color: '#374151' },

  /* Appointment modal */
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalBox: {
    width: '86%',
    backgroundColor: '#fff',
    padding: 18,
    borderRadius: 12,
  },
  modalTitle: { fontSize: 18, fontWeight: '700', color: '#1e3a8a', marginBottom: 12, textAlign: 'center' },
  appointmentRow: { borderBottomWidth: 0.8, borderColor: '#eee', paddingVertical: 10 },
  appointmentSpec: { fontWeight: '600', color: '#111' },
  appointmentTime: { color: '#555', marginTop: 4 },

  modalButton: {
    backgroundColor: '#1e3a8a',
    marginTop: 14,
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  modalButtonText: { color: '#fff', fontWeight: '600' },

  /* Profile, Meds, Buttons (unchanged) */
  profileButton: { width: 38, height: 38, borderRadius: 19, backgroundColor: '#1e3a8a', justifyContent: 'center', alignItems: 'center', marginRight: 10 },
  profileLetter: { color: '#fff', fontWeight: '700' },

  todayContainer: { width: '100%', backgroundColor: '#fff', borderRadius: 12, padding: 15, marginBottom: 25 },
  scrollArea: { maxHeight: 230 },
  emptyText: { color: '#6b7280', textAlign: 'center' },

  medCard: { backgroundColor: '#f1f5f9', borderRadius: 10, padding: 12, marginBottom: 10 },
  medTitle: { fontSize: 16, fontWeight: '600' },
  medDetails: { marginTop: 4, color: '#555' },

  checkboxButton: {
    marginTop: 8,
    borderWidth: 1,
    borderColor: '#1e3a8a',
    borderRadius: 6,
    paddingVertical: 6,
    paddingHorizontal: 10,
    backgroundColor: '#fff',
  },
  checkboxText: { color: '#1e3a8a', fontWeight: '500' },

  progressContainer: { marginTop: 8 },
  progressBarBackground: { height: 8, backgroundColor: '#e5e7eb', borderRadius: 4 },
  progressBarFill: { height: 8, backgroundColor: '#2563eb', borderRadius: 4 },
  progressText: { fontSize: 12, textAlign: 'right', marginTop: 4, color: '#374151' },

  buttonContainer: { width: '100%', alignItems: 'center', marginTop: 10 },
  button: { backgroundColor: '#1e3a8a', padding: 15, borderRadius: 10, width: '90%', alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: '600' },
});
