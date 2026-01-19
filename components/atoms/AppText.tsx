import React from "react";
import { Text, StyleSheet } from "react-native";

interface Props {
  children: React.ReactNode;
  weight?: "regular" | "medium" | "bold";
  size?: number;
  color?: string;
  style?: any;
}

const AppText: React.FC<Props> = ({
  children,
  weight = "regular",
  size = 16,
  color = "#333",
  style
}) => {
  return (
    <Text
      style={[
        styles.text,
        {
          fontSize: size,
          color: color,
          fontWeight:
            weight === "bold" ? "700" :
            weight === "medium" ? "500" : "400"
        },
        style
      ]}
    >
      {children}
    </Text>
  );
};

const styles = StyleSheet.create({
  text: {
    fontFamily: "System",
  },
});

export default AppText;
