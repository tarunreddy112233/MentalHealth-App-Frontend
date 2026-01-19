import React from "react";
import { View, StyleSheet } from "react-native";

interface Props {
  children: React.ReactNode;
  padding?: number;
  radius?: number;
}

const Card: React.FC<Props> = ({
  children,
  padding = 14,
  radius = 10
}) => {
  return (
    <View style={[styles.card, { padding, borderRadius: radius }]}>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: "white",
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    marginVertical: 8,
  },
});

export default Card;
