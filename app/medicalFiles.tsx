import AsyncStorage from '@react-native-async-storage/async-storage';
import { Buffer } from "buffer"; // needed for mobile base64 conversion
import * as FileSystem from 'expo-file-system';
import { router, useFocusEffect } from 'expo-router';
import React, { useState } from 'react';
import { Alert, Platform, StyleSheet, Text, View } from 'react-native';

import AppButton from '../components/atoms/AppButton'; // atom
import FileList from "../components/organisms/FileList"; // organism
import api from './api/axiosConfig';

export default function MedicalFiles() {
    const [files, setFiles] = useState([]);
    const [userId, setUserId] = useState<string | null>(null);

    const fetchFiles = async () => {
        try {
            const id = await AsyncStorage.getItem('userId');
            if (!id) return;
            setUserId(id);
            const res = await api.get(`/medhistory/get-files/${id}`);
            setFiles(res.data.files || []);
        } catch (err) {
            console.error('Error fetching files:', err);
            Alert.alert('Error', 'Failed to load medical files.');
        }
    };

    useFocusEffect(
        React.useCallback(() => {
            fetchFiles(); // re-fetch whenever page comes into focus
        }, [])
    );

    // ----------------- Download function -----------------
    const handleDownload = async (fileId: string, title: string) => {
        try {
            const res = await api.get(`/medhistory/view-file/${fileId}`, { responseType: "arraybuffer" });

            const mimeType = res.headers["content-type"];
            let ext = ".bin"; // fallback extension
            if (mimeType.includes("pdf")) ext = ".pdf";
            else if (mimeType.includes("jpeg")) ext = ".jpg";
            else if (mimeType.includes("png")) ext = ".png";
            const filename = title.endsWith(ext) ? title : title + ext;
            if (Platform.OS === "web") {
                // Web: download directly
                const blob = new Blob([res.data], { type: mimeType });
                const url = URL.createObjectURL(blob);
                const link = document.createElement("a");
                link.href = url;
                link.download = filename;
                link.click();
                URL.revokeObjectURL(url);
            } else {
                // Mobile: save to device storage
                const base64 = Buffer.from(res.data, "binary").toString("base64");
                const fileUri = `${FileSystem.documentDirectory}${filename}`;
                await FileSystem.writeAsStringAsync(fileUri, base64, {
                    encoding: FileSystem.EncodingType.Base64,
                });
                Alert.alert("Download complete", `Saved to: ${fileUri}`);
            }
        } catch (err) {
            console.error("Error downloading file:", err);
            Alert.alert("Error", "Failed to download file.");
        }
    };

    const handleView = (id: string) => router.push(`/viewFile?id=${id}`);

    // ----------------- Delete function -----------------
    const handleDelete = async (fileId: string) => {
        let confirmed = false;
        if (Platform.OS === "web") {
            confirmed = window.confirm("Are you sure you want to delete this file?");
        } else {
            // Mobile: use Alert
            confirmed = await new Promise((resolve) => {
                Alert.alert(
                    "Delete File",
                    "Are you sure you want to delete this file?",
                    [
                        { text: "Cancel", style: "cancel", onPress: () => resolve(false) },
                        { text: "Yes, Delete", style: "destructive", onPress: () => resolve(true) },
                    ]
                );
            });
        }
        if (!confirmed) return;
        // Call backend to delete
        try {
            await api.delete(`/medhistory/delete-file/${fileId}`);
            if (Platform.OS === "web") alert("File deleted successfully"); // web alert
            else Alert.alert("Deleted", "File deleted successfully"); // mobile
            fetchFiles(); // refresh list
        } catch (err) {
            console.error("Error deleting file:", err);
            if (Platform.OS === "web") alert("Failed to delete file");
            else Alert.alert("Error", "Failed to delete file.");
        }
    };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Your Medical Files</Text>
      {files.length === 0 ? (
        <Text style={styles.emptyText}>No medical files uploaded yet.</Text>
      ) : (
        <FileList
          files={files}
          onView={handleView}
          onDownload={handleDownload}
          onDelete={handleDelete}
        />
      )}
      <View style={styles.footer}>
        <AppButton 
          title="Upload Medical History" 
          onPress={() => router.push('/uploadHistory')}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#f9fafb" },
  header: { fontSize: 22, fontWeight: "bold", color: "#1e3a8a", marginBottom: 10 },
  emptyText: { textAlign: "center", marginTop: 20, color: "#888" },
  content: {flex: 1},
  footer: {paddingBottom: 20},
});