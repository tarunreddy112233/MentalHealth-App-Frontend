// import { useRouter } from 'expo-router';
// import React from 'react';
// import { Button, StyleSheet, Text, View } from 'react-native';

// export default function SecondScreen() {
//   const router = useRouter();

//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>Second Screen</Text>
//       <Button
//         title="Go Back Home"
//         onPress={() => router.push('/')}
//       />
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     padding: 20,
//     backgroundColor: '#ffe4e1',
//   },
//   title: {
//     fontSize: 24,
//     marginBottom: 20,
//   },
// });

import { useRouter } from 'expo-router';
import React from 'react';
import { Button, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function SecondScreen() {
  const router = useRouter();

  // Breadcrumb items
  const breadcrumbs = ['Home', 'Mental Care'];

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Breadcrumb */}
      <View style={styles.breadcrumbContainer}>
        {breadcrumbs.map((item, index) => (
          <Text key={index} style={styles.breadcrumbText}>
            {item} {index < breadcrumbs.length - 1 ? '>' : ''}
          </Text>
        ))}
      </View>

      {/* Welcome Text */}
      <Text style={styles.title}>Welcome to Mental Care!</Text>
      <Text style={styles.subtitle}>
        Enroll now to manage your appointments, medications, and personal health records.
      </Text>

      {/* Options */}
      <View style={styles.optionsContainer}>
        <TouchableOpacity style={styles.optionButton} onPress={() => alert('Schedule Appointment')}>
          <Text style={styles.optionText}>Schedule Appointment</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.optionButton} onPress={() => alert('Know Your Medication')}>
          <Text style={styles.optionText}>Know Your Medication</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.optionButton} onPress={() => alert('Submit Form About You')}>
          <Text style={styles.optionText}>Submit Form About You</Text>
        </TouchableOpacity>
      </View>

      {/* Go Back Button */}
      <Button title="Go Back Home" onPress={() => router.push('/')} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: '#fff',
    alignItems: 'center',
  },
  breadcrumbContainer: {
    flexDirection: 'row',
    marginBottom: 15,
  },
  breadcrumbText: {
    fontSize: 14,
    color: '#555',
    marginRight: 5,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
    color: '#007AFF',
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 20,
    textAlign: 'center',
    color: '#333',
  },
  optionsContainer: {
    width: '100%',
    marginBottom: 30,
  },
  optionButton: {
    backgroundColor: '#dbeafe',
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
    alignItems: 'center',
  },
  optionText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1D4ED8',
  },
});
