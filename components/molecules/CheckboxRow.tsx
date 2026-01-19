// import React from 'react';
// import { StyleSheet, Switch, Text, View } from 'react-native';

// export default function CheckboxRow({ label, checked, onToggle }) {
//   return (
//     <View style={styles.row}>
//       <Switch value={checked} onValueChange={onToggle} />
//       <Text style={styles.text}>{label}</Text>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   row: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginRight: 20,
//     marginBottom: 10,
//   },
//   text: {
//     marginLeft: 8,
//     fontSize: 15,
//     color: '#374151',
//   },
// });


import { StyleSheet, Switch, Text, View } from 'react-native';

type CheckboxRowProps = {
  label: string;
  checked: boolean;
  onToggle: () => void;
};

export default function CheckboxRow({ label, checked, onToggle }: CheckboxRowProps) {
  return (
    <View style={styles.row}>
      <Switch value={checked} onValueChange={onToggle} />
      <Text style={styles.text}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 20,
    marginBottom: 10,
  },
  text: {
    marginLeft: 8,
    fontSize: 15,
    color: '#374151',
  },
});
