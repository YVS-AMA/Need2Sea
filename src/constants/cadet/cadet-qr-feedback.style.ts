import {Platform, StatusBar, StyleSheet} from "react-native";
import {colors} from "@/src/constants/style";

const FRAME = 240;

const feedbackScannerCadetStyle = StyleSheet.create ({
    container: {
        flex: 1,
        backgroundColor: "#000",
    },
    overlay: {
        ...StyleSheet.absoluteFillObject,
        flexDirection: "column",
    },
    dimSection: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.65)",
    },
    middleRow: {
        flexDirection: "row",
    },
    clearFrame: {
        width: FRAME,
        height: FRAME,
    },
    corner: {
        position: "absolute",
        width: 24,
        height: 24,
        borderColor: colors.white,
    },
    topLeft: {
        top: 0,
        left: 0,
        borderTopWidth: 3,
        borderLeftWidth: 3,
        borderTopLeftRadius: 6,
    },
    topRight: {
        top: 0,
        right: 0,
        borderTopWidth: 3,
        borderRightWidth: 3,
        borderTopRightRadius: 6,
    },
    bottomLeft: {
        bottom: 0,
        left: 0,
        borderBottomWidth: 3,
        borderLeftWidth: 3,
        borderBottomLeftRadius: 6,
    },
    bottomRight: {
        bottom: 0,
        right: 0,
        borderBottomWidth: 3,
        borderRightWidth: 3,
        borderBottomRightRadius: 6,
    },
    header: {
        position: "absolute",
        top: Platform.OS === "android" ? StatusBar.currentHeight ?? 24 : 56,
        left: 0,
        right: 0,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: 20,
    },
    closeBtn: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: "rgba(0,0,0,0.45)",
        alignItems: "center",
        justifyContent: "center",
    },
    headerTitle: {
        color: colors.white,
        fontSize: 17,
        fontWeight: "700",
    },
    hint: {
        position: "absolute",
        bottom: 100,
        left: 0,
        right: 0,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
    },
    hintText: {
        color: "rgba(255,255,255,0.85)",
        fontSize: 14,
        fontWeight: "500",
    },
    permissionContainer: {
        flex: 1,
        backgroundColor: colors.background,
        alignItems: "center",
        justifyContent: "center",
        padding: 32,
    },
    permissionTitle: {
        fontSize: 20,
        fontWeight: "800",
        color: colors.textPrimary,
        marginBottom: 12,
        textAlign: "center",
    },
    permissionText: {
        fontSize: 14,
        color: colors.textSecondary,
        textAlign: "center",
        lineHeight: 21,
        marginBottom: 28,
    },
    permissionButton: {
        width: "100%",
        height: 52,
        backgroundColor: colors.primary,
        borderRadius: 14,
        alignItems: "center",
        justifyContent: "center",
    },
    permissionButtonText: {
        color: colors.white,
        fontSize: 15,
        fontWeight: "700",
    },
    cancelLink: {
        marginTop: 16,
        padding: 8,
    },
    cancelLinkText: {
        color: colors.textSecondary,
        fontSize: 14,
    },
});

export default feedbackScannerCadetStyle;