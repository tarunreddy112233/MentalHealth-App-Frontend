import React from "react";
import { StyleSheet, View } from "react-native";
import AppButton from "../atoms/AppButton";
import AppInput from "../atoms/AppInput";
import FilePicker from "../molecules/FilePicker";
import AppText from "../atoms/AppText";

interface Props {
  title: string;
  onTitleChange: (text: string) => void;
  fileName: string | null;
   uploadError: string;
  onPickFile: () => void;
  onUpload: () => void;
}

const UploadForm: React.FC<Props> = ({
  title,
  onTitleChange,
  fileName,
  uploadError,
  onPickFile,
  onUpload,
}) => {
  return (
    <View style={styles.container}>
        <AppText style={styles.header}>Upload Medical Document</AppText>
      <AppInput
        placeholder="Enter title or description"
        value={title}
        onChangeText={onTitleChange}
      />
       {uploadError ? <AppText style={styles.error}>{uploadError}</AppText> : null}
      <FilePicker fileName={fileName} onPick={onPickFile} />

      <AppButton title="Upload" onPress={onUpload} variant="primary" />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { width: "100%", marginTop: 20 },
  header: { fontSize: 22, fontWeight: '700', color: '#1e3a8a', marginBottom: 20, textAlign: 'center' },
  error: {
    color: 'red',
    textAlign: 'center',
    marginBottom: 5,
    fontWeight: '500',
  }
});

export default UploadForm;
