// import { StyleSheet, TextInput } from 'react-native';

// type Props = {
//   value: string;
//   onChangeText: (t: string) => void;
//   placeholder: string;
//   secureTextEntry?: boolean;
//   keyboardType?: 'default' | 'numeric' | 'email-address';
// };

// export default function Input({
//   value,
//   onChangeText,
//   placeholder,
//   secureTextEntry,
//   keyboardType = 'default',
// }: Props) {
//   return (
//     <TextInput
//       value={value}
//       onChangeText={onChangeText}
//       placeholder={placeholder}
//       secureTextEntry={secureTextEntry}
//       keyboardType={keyboardType}
//       style={styles.input}
//       placeholderTextColor="#777"
//     />
//   );
// }

// const styles = StyleSheet.create({
//   input: {
//     borderWidth: 1,
//     borderColor: '#cbd5e1',
//     borderRadius: 10,
//     padding: 12,
//     marginBottom: 12,
//     backgroundColor: '#fff',
//   },
// });

import { StyleSheet, TextInput, TextInputProps } from 'react-native';

type Props = {
  value: string;
  onChangeText: (t: string) => void;
  placeholder: string;
  secureTextEntry?: boolean;
  keyboardType?: 'default' | 'numeric' | 'email-address';
  multiline?: boolean;
  numberOfLines?: number;
  editable?: boolean;
  style?: TextInputProps['style']; // allow style override
};

export default function Input({
  value,
  onChangeText,
  placeholder,
  secureTextEntry,
  keyboardType = 'default',
  multiline = false,
  numberOfLines = 1,
  editable = true,
  style,
}: Props) {
  return (
    <TextInput
      value={value}
      onChangeText={onChangeText}
      placeholder={placeholder}
      secureTextEntry={secureTextEntry}
      keyboardType={keyboardType}
      multiline={multiline}
      numberOfLines={numberOfLines}
      editable={editable}
      autoCapitalize="none"
      placeholderTextColor="#777"
      style={[styles.input, style]} // allow custom styling
    />
  );
}

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
    backgroundColor: '#fff',
  },
});
