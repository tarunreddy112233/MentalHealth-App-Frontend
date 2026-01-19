import * as FileSystem from "expo-file-system";
import { useLocalSearchParams } from "expo-router";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, Platform, StyleSheet, View } from "react-native";
import { WebView } from "react-native-webview";
import api from "./api/axiosConfig";

export default function ViewFile() {
  const { id } = useLocalSearchParams();
  const [loading, setLoading] = useState(true);
  const [fileUri, setFileUri] = useState<string | null>(null);
  const [fileType, setFileType] = useState<string>("");

  useEffect(() => {
    const fetchFile = async () => {
      try {
        const res = await api.get(`/medhistory/view-file/${id}`, { responseType: "arraybuffer" });
        const contentType = res.headers["content-type"];
        setFileType(contentType);

        if (Platform.OS === "web") {
          // On web, open directly in a new tab
          const blob = new Blob([res.data], { type: contentType });
          const url = URL.createObjectURL(blob);
          window.open(url, "_blank");
          setLoading(false);
          return;
        }
        else {
          const base64 = Buffer.from(res.data, "binary").toString("base64");
          const uri = `${FileSystem.cacheDirectory}tempfile.${contentType.includes("pdf") ? "pdf" : "jpg"}`;
          await FileSystem.writeAsStringAsync(uri, base64, { encoding: FileSystem.EncodingType.Base64 });
          setFileUri(uri)
        }
      } catch (err) {
        console.error("Error fetching file:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchFile();
  }, [id]);

  if (Platform.OS === "web") return null; // web already opens tab

  if (loading)
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#2563eb" />
      </View>
    );

  if (!fileUri) return null;

  if (fileType.includes("pdf")) {
    return <WebView source={{ uri: fileUri }} style={{ flex: 1 }} />;
  } else {
    return <WebView source={{ uri: fileUri }} style={{ flex: 1 }} />;
  }
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
});
