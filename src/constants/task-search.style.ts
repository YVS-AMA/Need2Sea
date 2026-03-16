import {StyleSheet} from "react-native";

const taskSearchStyle = StyleSheet.create({
    searchContainer: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#F4F4F8",
        borderRadius: 12,
        paddingHorizontal: 12,
        marginBottom: 12,
        height: 42,
    },
    searchIcon: {
        marginRight: 8,
    },
    searchInput: {
        flex: 1,
        fontSize: 14,
        fontWeight: "500",
        color: "#1A1A2E",
        paddingVertical: 0,
    },
    clearButton: {
        marginLeft: 8,
        justifyContent: "center",
        alignItems: "center",
    },
    clearIcon: {
        width: 18,
        height: 18,
        borderRadius: 9,
        backgroundColor: "#C0C0CC",
        justifyContent: "center",
        alignItems: "center",
    },
});

export default taskSearchStyle;