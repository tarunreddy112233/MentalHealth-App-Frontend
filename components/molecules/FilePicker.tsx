import React from "react";
import { StyleSheet, View } from "react-native";
import AppButton from "../atoms/AppButton";
import AppText from "../atoms/AppText";

interface Props {
  fileName?: string | null;
  onPick: () => void;
}

const FilePicker: React.FC<Props> = ({ fileName, onPick }) => {
  return (
    <View style={styles.container}>
      <AppButton  title={fileName || "Choose File"} onPress={onPick} variant="primary" />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { marginVertical: 14 },
  box: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
    backgroundColor: "#fff",
  },
});

export default FilePicker;
