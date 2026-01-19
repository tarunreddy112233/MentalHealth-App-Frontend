import React from "react";
import { FlatList, View } from "react-native";
import FileItem from "../molecules/FileItem";

interface Item {
  _id: string;
  title: string;
  createdAt: string;
}

interface Props {
  files: Item[];
  onView: (id: string) => void;
  onDownload: (id: string, title: string) => void;
  onDelete: (id: string) => void;
}

const FileList: React.FC<Props> = ({
  files,
  onView,
  onDownload,
  onDelete,
}) => {
  return (
    <View>
      <FlatList
        data={files}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <FileItem
            title={item.title}
            date={
              item.createdAt
                ? new Date(item.createdAt).toLocaleDateString()
                : "Unknown"
            }
            onView={() => onView(item._id)}
            onDownload={() => onDownload(item._id, item.title)}
            onDelete={() => onDelete(item._id)}
          />
        )}
      />
    </View>
  );
};

export default FileList;
