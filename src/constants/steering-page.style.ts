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

    cardHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 2,
        marginBottom: 3,
        paddingBottom: 2,
        borderBottomWidth: 1,
        borderBottomColor: colors.accent,
    },
    headerAccent: { width: 4, height: 22, borderRadius: 2, backgroundColor: colors.primary },
    stripe: {
        width: 36,
        backgroundColor: colors.background,
        alignItems: 'center',
        justifyContent: 'center',
        borderRightWidth: 1,
        borderRightColor: colors.border,
    },
    stripeNum: { fontSize: 11, fontWeight: '800', color: colors.primary },

    body: { flex: 1, padding: 3 + 2, gap: 1 },
    topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
    route: { fontSize: 14, fontWeight: '700', color: colors.textPrimary, flex: 1, marginRight: 3 },
    hours: { fontSize: 13, fontWeight: '800', color: colors.primary, flexShrink: 0 },

    metaRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
    meta: { fontSize: 11, color: colors.textMuted },
    metaIcon:{ fontSize: 11 },
    metaSep: { fontSize: 11, color: colors.textMuted },

    expanded: { marginTop: 3, gap: 3 },
    remarksBox: { backgroundColor: colors.surface, borderRadius: 8, padding: 3, gap: 3 },
    remarksLabel:{ fontSize: 9, fontWeight: '700', color: colors.textMuted, textTransform: 'uppercase', letterSpacing: 0.8 },
    remarksText: { fontSize: 13, color: colors.textPrimary, lineHeight: 18 },
    noRemarks: { fontSize: 12, color: colors.textMuted, fontStyle: 'italic' },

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
    chevron: { fontSize: 10, color: colors.textMuted },

    empty: {
        alignItems: 'center',
        paddingVertical: 12,
        paddingHorizontal: 10,
        backgroundColor: colors.white,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: colors.border,
        borderStyle: 'dashed',
        gap: 1,
    },
    emptyIcon: { fontSize: 32, marginBottom: 1 },
    emptyTitle: { color: colors.textMuted },
    emptyBody: { textAlign: 'center', lineHeight: 17 },

    wrapper: { gap: 1 },

    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 1,
    },
    countBadge: {
        backgroundColor: colors.primary,
        borderRadius: 20,
        paddingHorizontal: 10,
        paddingVertical: 3,
    },
    countText: { fontSize: 12, fontWeight: '700', color: colors.white },

    saveBtn: {
        backgroundColor: colors.primary,
        borderRadius: 14,
        paddingVertical: 15,
        alignItems: 'center',
        justifyContent: 'center',
    },
    saveBtnText: {
        color: colors.white,
        fontSize: 16,
        fontWeight: '700',
        letterSpacing: 0.3,
    },

    addBtn: {
        borderRadius: 14,
        paddingVertical: 13,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 2,
        borderColor: colors.secondary,
        backgroundColor: colors.accent,
    },
    addBtnText: {
        color: colors.secondary,
        fontSize: 15,
        fontWeight: '700',
        letterSpacing: 0.2,
    },

    btnInner: { flexDirection: 'row', alignItems: 'center', gap: 8 },
    checkmark: { fontSize: 16, color: colors.white, fontWeight: '800' },
    addIcon: { fontSize: 16, color: colors.secondary, fontWeight: '800' },

    disabled:  { opacity: 0.45 },

    labelRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    label: { fontSize: 9, letterSpacing: 0.8 },
    counter:  { fontSize: 10, color: colors.surface, fontWeight: '500' },
    textarea: {
        borderWidth: 1.5,
        borderColor: colors.border,
        borderRadius: 12,
        padding: 12,
        fontSize: 14,
        color: colors.textPrimary,
        backgroundColor: colors.glass.pill,
        minHeight: 90,
        lineHeight: 20,
    },
    input: {
        borderWidth: 1.5,
        borderColor: colors.border,
        borderRadius: 10,
        paddingHorizontal: 11,
        paddingVertical: 9,
        fontSize: 14,
        fontWeight: '500',
        color: colors.textPrimary,
        backgroundColor: colors.surface,
        textAlign: 'center',
    },
    sectionTitle: { fontSize: 12, fontWeight: '700', color: colors.textMuted, textTransform: 'uppercase',
        letterSpacing: 0.8 },
    divider: { height: 1, backgroundColor: colors.surface, marginVertical: 2 },
    statusChip: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5,
        backgroundColor: colors.accent,
        borderRadius: 20,
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderWidth: 1,
        borderColor: colors.border,
    },
    statusChipSaved: { backgroundColor: colors.success, borderColor: colors.success + '40' },
});

