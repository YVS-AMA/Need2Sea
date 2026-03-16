import { colors } from "@/src/constants/style";

function useFilterChipStyle(active: boolean) {
    return {
        backgroundColor: active ? colors.primary : colors.white, borderColor: active ? colors.primary : colors.border,
        shadowColor: active ? colors.primary : "transparent",
        shadowRadius: active ? 6 : 0,
        shadowOpacity: active ? 0.25 : 0,
        labelColor: active ? colors.white : colors.textSecondary,
    } as const;
}

export default useFilterChipStyle;