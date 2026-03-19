import {StyleSheet} from "react-native";

export const tileStyle = StyleSheet.create({
    card: {
        alignSelf: "center",
        width: "100%",
        height: "100%",
        alignItems:"center",
        justifyContent: "center",
        paddingVertical: 48,
        borderRadius: 28,
        gap: 16,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.1,
        shadowRadius: 16,
        elevation: 6,
        overflow: "hidden",
    },
    iconBox: {
        width: 88,
        height: 88,
        borderRadius: 24,
        alignItems: "center",
        justifyContent: "center",
    },
    label: {
        fontSize: 24,
        fontWeight: "700",
        textAlign: "center",
    },
    subLabel: {
        fontSize: 14,
        color: "#999",
        textAlign: "center",
    },
    glow: {
        position: "absolute",
        width: 280,
        height: 280,
        borderRadius: 140,
        overflow: "hidden",
        right: -80,
        top: -80,
        opacity: 0.18,
    },
});

export const tileColors = {
    main: '#8F370E',
    light: '#FFE3CF',
    accent: '#D46306'
}