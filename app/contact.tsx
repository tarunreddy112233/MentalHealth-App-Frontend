import React from 'react';
import { Image, Linking, ScrollView, StyleSheet, Text, View } from 'react-native';

export default function ContactPage() {
  const email = 'contact@citizenhealthcare.com';
  const phone = '+1 (555) 123-4567';

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Contact Citizen Health Care</Text>

      {/* Hospital Image */}
      <Image
        source={require('../assets/images/mental-care-hospital.jpg')} // keep image here: /assets/images/mental-care-hospital.png
        style={styles.image}
        resizeMode="cover"
      />

      {/* Contact Info */}
      <View style={styles.infoContainer}>
        <Text style={styles.infoLabel}>Email:</Text>
        <Text style={styles.infoText} onPress={() => Linking.openURL(`mailto:${email}`)}>
          {email}
        </Text>

        <Text style={styles.infoLabel}>Phone:</Text>
        <Text style={styles.infoText} onPress={() => Linking.openURL(`tel:${phone}`)}>
          {phone}
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f0f9ff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1D4ED8',
    marginBottom: 20,
    textAlign: 'center',
  },
  image: {
    width: 300,
    height: 200,
    borderRadius: 12,
    marginBottom: 20,
  },
  infoContainer: {
    width: '100%',
    padding: 10,
  },
  infoLabel: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: 10,
    color: '#2563EB',
  },
  infoText: {
    fontSize: 16,
    color: '#1E40AF',
    textDecorationLine: 'underline',
  },
});
