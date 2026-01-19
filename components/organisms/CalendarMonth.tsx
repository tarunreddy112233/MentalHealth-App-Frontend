import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import CalendarRow from '../molecules/CalendarRow';

type Props = {
  year: number;
  month: number; // 0–11
  appointments: string[]; // ["2025-01-12", "2025-01-17"]
};

export default function CalendarMonth({ year, month, appointments }: Props) {
  const weeks: any[] = [];

  const firstDay = new Date(year, month, 1).getDay();
  const totalDays = new Date(year, month + 1, 0).getDate();
  const today = new Date();

  let current = 1;
  let done = false;

  while (!done) {
    const row = [];

    for (let i = 0; i < 7; i++) {
      if (weeks.length === 0 && i < firstDay) {
        row.push({ day: null });
      } else if (current > totalDays) {
        row.push({ day: null });
        done = true;
      } else {
        const dStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(
          current
        ).padStart(2, '0')}`;

        row.push({
          day: current,
          isToday:
            current === today.getDate() &&
            month === today.getMonth() &&
            year === today.getFullYear(),

          isAppointment: appointments.includes(dStr),
        });

        current++;
      }
    }

    weeks.push(row);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.monthName}>
        {new Date(year, month).toLocaleString('default', { month: 'long' })} {year}
      </Text>

      {weeks.map((row, i) => (
        <CalendarRow key={i} days={row} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { width: '100%', marginTop: 15 },
  monthName: {
    textAlign: 'center',
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 10,
    color: '#1e3a8a',
  },
});
