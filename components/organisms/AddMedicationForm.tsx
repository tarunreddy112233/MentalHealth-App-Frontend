// import { Picker } from '@react-native-picker/picker';
// import React, { useState } from 'react';
// import { StyleSheet, TextInput, View } from 'react-native';

// // molecules
// import CheckboxRow from '../molecules/CheckboxRow';
// import DatePickerField from '../molecules/DatePickerField';

// // atoms
// import Label from '../atoms/Label';

// const timeOptions = ['Morning', 'Afternoon', 'Evening', 'Night'];

// export default function MedicationForm({ formData, setFormData }) {
//   const [showStartPicker, setShowStartPicker] = useState(false);
//   const [showEndPicker, setShowEndPicker] = useState(false);

//   const handleToggleTime = (option: string) => {
//     setFormData(prev => {
//       const exists = prev.time.includes(option);
//       return {
//         ...prev,
//         time: exists ? prev.time.filter(t => t !== option) : [...prev.time, option],
//       };
//     });
//   };

//   return (
//     <View>
//       <Label text="Drug Name *" />
//       <TextInput
//         style={styles.input}
//         value={formData.drugName}
//         onChangeText={t => setFormData({ ...formData, drugName: t })}
//         placeholder="Enter drug name"
//       />

//       <Label text="Dosage *" />
//       <TextInput
//         style={styles.input}
//         value={formData.dosage}
//         onChangeText={t => setFormData({ ...formData, dosage: t })}
//         placeholder="e.g. 500mg"
//       />

//       <Label text="Type *" />
//       <View style={styles.picker}>
//         <Picker
//           selectedValue={formData.type}
//           onValueChange={t => setFormData({ ...formData, type: t })}
//         >
//           <Picker.Item label="Select Type" value="" />
//           <Picker.Item label="Tablet" value="tablet" />
//           <Picker.Item label="Capsule" value="capsule" />
//           <Picker.Item label="Syrup" value="syrup" />
//           <Picker.Item label="Injection" value="injection" />
//         </Picker>
//       </View>

//       <Label text="Time *" />
//       <View style={styles.timeContainer}>
//         {timeOptions.map(option => (
//           <CheckboxRow
//             key={option}
//             checked={formData.time.includes(option)}
//             label={option}
//             onToggle={() => handleToggleTime(option)}
//           />
//         ))}
//       </View>

//       {/* Start Date */}
//       <DatePickerField
//         label="Start Date (optional)"
//         date={formData.startDate}
//         onChange={d => setFormData({ ...formData, startDate: d })}
//       />

//       {/* End Date */}
//       <DatePickerField
//         label="End Date (optional)"
//         date={formData.endDate}
//         onChange={d => setFormData({ ...formData, endDate: d })}
//       />

//       {/* Notes */}
//       <Label text="Notes (optional)" />
//       <TextInput
//         style={[styles.input, { height: 80 }]}
//         multiline
//         value={formData.notes}
//         onChangeText={t => setFormData({ ...formData, notes: t })}
//         placeholder="Write notes..."
//       />
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   input: {
//     backgroundColor: '#fff',
//     padding: 12,
//     borderRadius: 10,
//     borderWidth: 1,
//     borderColor: '#ddd',
//     marginBottom: 12,
//   },
//   picker: {
//     backgroundColor: '#fff',
//     borderRadius: 10,
//     borderWidth: 1,
//     borderColor: '#ddd',
//     marginBottom: 10,
//   },
//   timeContainer: {
//     flexDirection: 'row',
//     flexWrap: 'wrap',
//     marginBottom: 15,
//   },
// });



import { Picker } from '@react-native-picker/picker';
import React, { Dispatch, SetStateAction, useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';

// molecules
import CheckboxRow from '../molecules/CheckboxRow';
import DatePickerField from '../molecules/DatePickerField';

// atoms
import Label from '../atoms/Label';

const timeOptions = ['Morning', 'Afternoon', 'Evening', 'Night'];

interface MedicationFormData {
  drugName: string;
  dosage: string;
  type: string;
  time: string[]; // selected time options
  startDate?: string | null;
  endDate?: string | null;
  notes?: string;
}

interface MedicationFormProps {
  formData: MedicationFormData;
  setFormData: Dispatch<SetStateAction<MedicationFormData>>;
}

export default function MedicationForm({ formData, setFormData }: MedicationFormProps) {
  const [showStartPicker, setShowStartPicker] = useState(false);
  const [showEndPicker, setShowEndPicker] = useState(false);

  const handleToggleTime = (option: string) => {
    setFormData((prev: MedicationFormData) => {
      const exists = prev.time.includes(option);
      return {
        ...prev,
        time: exists ? prev.time.filter(t => t !== option) : [...prev.time, option],
      };
    });
  };

  return (
    <View>
      <Label text="Drug Name *" />
      <TextInput
        style={styles.input}
        value={formData.drugName}
        onChangeText={(t: string) => setFormData({ ...formData, drugName: t })}
        placeholder="Enter drug name"
      />

      <Label text="Dosage *" />
      <TextInput
        style={styles.input}
        value={formData.dosage}
        onChangeText={(t: string) => setFormData({ ...formData, dosage: t })}
        placeholder="e.g. 500mg"
      />

      <Label text="Type *" />
      <View style={styles.picker}>
        <Picker
          selectedValue={formData.type}
          onValueChange={(t: string) => setFormData({ ...formData, type: t })}
        >
          <Picker.Item label="Select Type" value="" />
          <Picker.Item label="Tablet" value="tablet" />
          <Picker.Item label="Capsule" value="capsule" />
          <Picker.Item label="Syrup" value="syrup" />
          <Picker.Item label="Injection" value="injection" />
        </Picker>
      </View>

      <Label text="Time *" />
      <View style={styles.timeContainer}>
        {timeOptions.map(option => (
          <CheckboxRow
            key={option}
            checked={formData.time.includes(option)}
            label={option}
            onToggle={() => handleToggleTime(option)}
          />
        ))}
      </View>

      {/* Start Date */}
      <DatePickerField
        label="Start Date (optional)"
        date={formData.startDate ?? null}
        onChange={(d: string) => setFormData({ ...formData, startDate: d })}
      />

      {/* End Date */}
      <DatePickerField
        label="End Date (optional)"
        date={formData.endDate ?? null}
        onChange={(d: string) => setFormData({ ...formData, endDate: d })}
      />

      {/* Notes */}
      <Label text="Notes (optional)" />
      <TextInput
        style={[styles.input, { height: 80 }]}
        multiline
        value={formData.notes}
        onChangeText={(t: string) => setFormData({ ...formData, notes: t })}
        placeholder="Write notes..."
      />
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ddd',
    marginBottom: 12,
  },
  picker: {
    backgroundColor: '#fff',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ddd',
    marginBottom: 10,
  },
  timeContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 15,
  },
});
