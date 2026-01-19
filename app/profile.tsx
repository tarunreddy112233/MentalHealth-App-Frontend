import AsyncStorage from '@react-native-async-storage/async-storage';
// Removed: import * as ImagePicker from 'expo-image-picker';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import api from './api/axiosConfig';

// Atoms
import TextAtom from '../components/atoms/TextAtom';

// Molecules
import OptionButton from '../components/molecules/OptionButton';
// Removed: import ProfileImagePicker from '../components/molecules/ProfileImagePicker';

// Organisms
import ProfileDetailsBox from '../components/organisms/ProfileDetailsBox';

interface UserType {
  name?: string;
  email?: string;
  dob?: string;
  height?: number;
  weight?: number;
  profileImage?: string;
}

export default function ProfileScreen() {
  const [user, setUser] = useState<UserType | null>(null);
  const [profileImage, setProfileImage] = useState<string>('');
  const router = useRouter();

  // Fetch user details
  useEffect(() => {
    const getUserDetails = async () => {
      const userId = await AsyncStorage.getItem('userId');
      const storedImage = await AsyncStorage.getItem('profileImage');

      if (storedImage) setProfileImage(storedImage);
      if (!userId) return;

      try {
        const res = await api.get(`/profile/${userId}`);
        setUser(res.data.user);

        // Keep logic to load image URL from API/storage
        if (res.data.user.profileImage) {
          setProfileImage(res.data.user.profileImage);
          AsyncStorage.setItem('profileImage', res.data.user.profileImage);
        }
      } catch (err) {
        console.error('User fetch error:', err);
      }
    };

    getUserDetails();
  }, []);

  // Logout user
  const handleLogout = async () => {
    await AsyncStorage.multiRemove(['userId', 'userName', 'token', 'profileImage']);
    router.replace('/');
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.imagePlaceholder}>
          <TextAtom style={styles.initials}>
            {user?.name ? user.name.charAt(0).toUpperCase() : 'U'}
          </TextAtom>
        </View>
        <TextAtom style={styles.name}>{user?.name || 'User'}</TextAtom>
      </View>

      {/* User details */}
      <ProfileDetailsBox user={user} />

      {/* Options */}
      <ScrollView style={styles.optionsContainer}>
        <OptionButton title="Logout" onPress={handleLogout} isLogout />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f9f9f9', padding: 20 },
  header: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  // Added a placeholder style for the profile image spot
  imagePlaceholder: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#ccc', // Placeholder background color
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15, // Spacing before the name
  },
  initials: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  name: { fontSize: 20, fontWeight: '600', color: '#1e3a8a' },
  optionsContainer: { marginTop: 20 },
});