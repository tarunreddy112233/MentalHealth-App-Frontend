import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";

interface Props {
    title: string;
    onPress: () => void;
    disabled?: boolean;
    variant?: "primary" | "outline";
}

const AppButton: React.FC<Props> = ({ title, onPress, disabled, variant = "primary" }) => {
    return (
        <TouchableOpacity
            disabled={disabled}
            onPress={onPress}
            style={[
                styles.button,
                variant === "outline" && styles.outlineButton,
                disabled && styles.disabled
            ]}
        >
            <Text
                style={[
                    styles.text,
                    variant === "outline" && styles.outlineText
                ]}
            >
                {title}
            </Text>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    button: {
        backgroundColor: "#4A90E2",
        padding: 14,
        alignItems: "center",
        borderRadius: 8,
    },
    outlineButton: {
        backgroundColor: "transparent",
        borderWidth: 1,
        borderColor: "#4A90E2",
    },
    text: {
        color: "white",
        fontSize: 16,
        fontWeight: "600",
    },
    outlineText: {
        color: "#4A90E2",
    },
    disabled: {
        opacity: 0.5,
    },
});

export default AppButton;
