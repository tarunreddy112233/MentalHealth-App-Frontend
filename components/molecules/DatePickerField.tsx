import DateTimePicker from '@react-native-community/datetimepicker';
import React, { useState } from 'react';
import { Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface DatePickerFieldProps {
  label: string;
  date: string | null; 
  onChange: (date: string) => void; 
}

export default function DatePickerField({ label, date, onChange }: DatePickerFieldProps) {
  const [showPicker, setShowPicker] = useState(false);

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>

      {Platform.OS === 'web' ? (
        <input
          type="date"
          value={date ?? ''}
          onChange={e => onChange(e.target.value)}
          className="date-web-input"
        />
      ) : (
        <>
          <TouchableOpacity 
            style={styles.dateBtn} 
            onPress={() => setShowPicker(true)}
          >
            <Text style={styles.dateText}>
              {date ? new Date(date).toDateString() : 'Select Date'}
            </Text>
          </TouchableOpacity>

          {showPicker && (
            <DateTimePicker
              value={date ? new Date(date) : new Date()}
              mode="date"
              onChange={(event, selectedDate) => {
                setShowPicker(false);
                if (selectedDate) {
                  onChange(selectedDate.toISOString().split('T')[0]);
                }
              }}
            />
          )}
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,     // ✅ Adds space between Start and End Date
  },
  label: {
    fontSize: 15,
    color: '#374151',
    marginBottom: 6,      // Slight spacing before button
    fontWeight: '500',
  },
  dateBtn: {
    backgroundColor: '#e5e7eb',
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  dateText: { 
    color: '#111827' 
  },
});
