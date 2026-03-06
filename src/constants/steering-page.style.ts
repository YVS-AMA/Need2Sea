import {colors} from "@/src/constants/style";
import {StyleSheet} from 'react-native';


export const steeringPageStyle = StyleSheet.create({
    card: {
        flexDirection: 'row',
        backgroundColor: colors.white,
        borderRadius: 14,
        borderWidth: 1,
        borderColor: colors.border,
        overflow: 'hidden',
        marginBottom: 3,
    },

    stripe: {
        width: 36,
        backgroundColor: colors.background,
        alignItems: 'center',
        justifyContent: 'center',
        borderRightWidth: 1,
        borderRightColor: colors.border,
    },
    stripeNum: { fontSize: 11, fontWeight: '800', color: colors.primary },

    body:    { flex: 1, padding: 3 + 2, gap: 1 },
    topRow:  { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
    route:   { fontSize: 14, fontWeight: '700', color: colors.textPrimary, flex: 1, marginRight: 3 },
    hours:   { fontSize: 13, fontWeight: '800', color: colors.primary, flexShrink: 0 },

    metaRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
    meta: { fontSize: 11, color: colors.textMuted },
    metaIcon:{ fontSize: 11 },
    metaSep: { fontSize: 11, color: colors.textMuted },

    expanded:    { marginTop: 3, gap: 3 },
    remarksBox:  { backgroundColor: colors.surface, borderRadius: 8, padding: 3, gap: 3 },
    remarksLabel:{ fontSize: 9, fontWeight: '700', color: colors.textMuted, textTransform: 'uppercase', letterSpacing: 0.8 },
    remarksText: { fontSize: 13, color: colors.textPrimary, lineHeight: 18 },
    noRemarks:   { fontSize: 12, color: colors.textMuted, fontStyle: 'italic' },

    deleteBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 3,
        borderRadius: 8,
        backgroundColor: colors.danger,
        borderWidth: 1,
        borderColor: colors.danger + '30',
    },
    deleteBtnText: { fontSize: 13, color: colors.danger, fontWeight: '700' },

    chevronBtn: { paddingHorizontal: 3, justifyContent: 'center' },
    chevron:    { fontSize: 10, color: colors.textMuted },
});

