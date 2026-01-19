import { StyleSheet, Text, View } from 'react-native';

type Props = {
  day: number | null;
  isToday: boolean;
  isAppointment: boolean;
};

export default function CalendarDay({ day, isToday, isAppointment }: Props) {
  if (!day) return <View style={styles.emptyCell} />;

  return (
    <View
      style={[
        styles.cell,
        isToday && styles.todayCell,
        isAppointment && styles.appointmentCell,
      ]}
    >
      <Text style={styles.text}>{day}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  emptyCell: {
    width: '14.28%',
    paddingVertical: 16,
  },
  cell: {
    width: '14.28%',
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  todayCell: {
    backgroundColor: '#1e3a8a',
  },
  appointmentCell: {
    backgroundColor: '#10b981', // green highlight
  },
  text: {
    color: '#000',
    fontWeight: '600',
  },
});
