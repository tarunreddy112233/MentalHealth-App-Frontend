import AsyncStorage from '@react-native-async-storage/async-storage';
import * as DocumentPicker from 'expo-document-picker';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Alert, Platform, StyleSheet, View } from 'react-native';
import UploadForm from "../components/organisms/UploadForm"; // organism
import api from './api/axiosConfig';

export default function UploadHistory() {
  const [title, setTitle] = useState('');
  const [file, setFile] = useState<any>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState('');
  const router = useRouter();

  useEffect(() => {
    const fetchUserId = async () => {
      const storedId = await AsyncStorage.getItem('userId');
      setUserId(storedId);
      console.log('Fetched User ID:', storedId);
    };
    fetchUserId();
  }, []);

  const pickFile = async () => {
    console.log("pickFile");
    try {
      if (Platform.OS === 'web') {
        // Web file picker
        const input = document.createElement('input');
        input.type = 'file';
        input.onchange = (event: any) => {
          const selected = event.target.files[0];
          if (selected) {
            const fileData = {
              uri: URL.createObjectURL(selected),
              name: selected.name,
              type: selected.type,
              file: selected,
            };
            console.log("File selected (web):", fileData);
            setFile(fileData);
          }
        };
        input.click();
      } else {
        // Mobile (iOS / Android)
        const result = await DocumentPicker.getDocumentAsync({ type: '*/*' });
        if (result.type === 'success') {
          console.log("File selected (mobile):", result);
          setFile(result);
        }
      }
    } catch (err) {
      console.log('Error selecting file:', err);
      Alert.alert('Error', 'File selection failed.');
    }
  };

  const handleUpload = async () => {
    setUploadError('');
    console.log("handle upload");
    if (!title || !file) {
      setUploadError('Please enter a title and select a file.');
      return ;
    }
    console.log('Title:', title);
    console.log('File:', file);

    const formData = new FormData();
    formData.append('title', title);
    formData.append('userId', userId || '');

    if (Platform.OS === 'web') {
      formData.append('file', file.file);
    } else {
      formData.append('file', {
        uri: file.uri,
        type: file.mimeType || 'application/octet-stream',
        name: file.name || 'uploaded-file',
      } as any);
    }

    try {
      const response = await api.post('/medhistory/upload-history', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      console.log('Success', response.data.message || 'File uploaded successfully!');
      // ✅ Auto redirect (no Alert)
      if (Platform.OS === 'web') {
        window.alert('File uploaded successfully!');
      } else {
        Alert.alert('Success', 'File uploaded successfully!');
      }
      // ✅ Navigate back automatically
      setTimeout(() => {
        router.replace('/medicalFiles'); // or router.back() if you want to go one step back
      }, 800);

      setTitle('');
      setFile(null);
    } catch (err: any) {
      console.error('Upload error:', err);
      Alert.alert('Error', err.response?.data?.error || 'Upload failed.');
    }
  };

  return (
    <View style={styles.container}>
      <UploadForm
        title={title}
        onTitleChange={setTitle}
        fileName={file?.name || null}
        uploadError={uploadError}
        onPickFile={pickFile}
        onUpload={handleUpload}
      />
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f9fafb", padding: 20, justifyContent: "center" },
});
