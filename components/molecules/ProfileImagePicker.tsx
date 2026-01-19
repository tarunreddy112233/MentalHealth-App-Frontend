import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import ImageAtom from '../atoms/ImageAtom';
import PressableAtom from '../atoms/PressableAtom';

interface ProfileImagePickerProps {
  imageUri: string;
  onPress: () => void;
}

export default function ProfileImagePicker({ imageUri, onPress }: ProfileImagePickerProps) {
  return (
    <View style={styles.wrapper}>
      <PressableAtom style={styles.touchable} onPress={onPress}>
        <ImageAtom
          source={
            imageUri
              ? { uri: imageUri }
              : require('../../assets/profile.jpg')
          }
          style={styles.image}
        />
        <View style={styles.editIconContainer}>
          <Ionicons name="pencil" size={18} color="#fff" />
        </View>
      </PressableAtom>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { position: 'relative', width: 90, height: 90, marginRight: 15 },
  touchable: {
    width: '100%',
    height: '100%',
    borderRadius: 45,
    overflow: 'hidden',
    backgroundColor: '#e5e7eb',
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: { width: '175%', height: '175%', resizeMode: 'cover' },
  editIconContainer: {
    position: 'absolute',
    bottom: 4,
    right: 4,
    backgroundColor: '#1e3a8a',
    borderRadius: 16,
    padding: 5,
    borderWidth: 2,
    borderColor: '#fff',
  },
});
