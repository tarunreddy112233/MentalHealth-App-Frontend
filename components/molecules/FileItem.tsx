import React from "react";
import { View, TouchableOpacity, StyleSheet } from "react-native";
import AppText from "../atoms/AppText";
import Card from "../atoms/Card";
import { AntDesign } from "@expo/vector-icons";

interface Props {
  title: string;
  date: string;
  onView: () => void;
  onDownload: () => void;
  onDelete: () => void;
}

const FileItem: React.FC<Props> = ({
  title,
  date,
  onView,
  onDownload,
  onDelete
}) => {
  return (
    <Card padding={14}>
      <View style={styles.row}>
        <TouchableOpacity style={{ flex: 1 }} onPress={onView}>
          <AppText weight="medium">{title}</AppText>
          <AppText size={13} color="#555">
            {date}
          </AppText>
        </TouchableOpacity>

        {/* Download icon */}
        <TouchableOpacity onPress={onDownload} style={styles.icon}>
          <AntDesign name="download" size={22} color="#2563eb" />
        </TouchableOpacity>

        {/* Delete icon */}
        <TouchableOpacity onPress={onDelete} style={styles.icon}>
          <AntDesign name="delete" size={22} color="red" />
        </TouchableOpacity>
      </View>
    </Card>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
  icon: {
    paddingHorizontal: 8,
  },
});

export default FileItem;
