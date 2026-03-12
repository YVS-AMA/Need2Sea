import { StyleSheet } from 'react-native';
import {colors} from "@/src/constants/style";

const FRAME_SIZE = 280;
const CORNER_SIZE = 24;
const CORNER_THICKNESS = 3;

export const scanPageStyle = StyleSheet.create({

    frameOuter: {
        width: FRAME_SIZE,
        height: FRAME_SIZE,
        position: "relative",
    },
    camera: {
        width: FRAME_SIZE,
        height: FRAME_SIZE,
        borderRadius: 8,
        overflow: "hidden",
    },
    // Corner accent pieces
    corner: {
        position: "absolute",
        width: CORNER_SIZE,
        height: CORNER_SIZE,
        zIndex: 10,
    },
    topLeft: {
        top: 0,
        left: 0,
        borderTopWidth: CORNER_THICKNESS,
        borderLeftWidth: CORNER_THICKNESS,
        borderColor: colors.secondary,
        borderTopLeftRadius: 8,
    },
    topRight: {
        top: 0,
        right: 0,
        borderTopWidth: CORNER_THICKNESS,
        borderRightWidth: CORNER_THICKNESS,
        borderColor: colors.secondary,
        borderTopRightRadius: 8,
    },
    bottomLeft: {
        bottom: 0,
        left: 0,
        borderBottomWidth: CORNER_THICKNESS,
        borderLeftWidth: CORNER_THICKNESS,
        borderColor: colors.secondary,
        borderBottomLeftRadius: 8,
    },
    bottomRight: {
        bottom: 0,
        right: 0,
        borderBottomWidth: CORNER_THICKNESS,
        borderRightWidth: CORNER_THICKNESS,
        borderColor: colors.secondary,
        borderBottomRightRadius: 8,
    },
    resultContainer: {
        marginTop: 32,
        alignItems: "center",
        paddingHorizontal: 24,
        minHeight: 60,
    },
});