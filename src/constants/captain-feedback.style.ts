import {colors} from "@/src/constants/style";

export const captainFeedbackStyles = {
    card: {
        shadowColor: "#09637E",
        shadowOffset: {width: 0, height: 4},
        shadowOpacity: 0.08,
        shadowRadius: 12,
        elevation: 4,
    },
    divider: {
        height: 1,
        backgroundColor: colors.border,
        marginVertical: 12,
    },

    scrollContent: {
        padding: 20,
        paddingBottom: 60,
    },
    loadingContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: colors.background,
        gap: 12,
    },
    loadingText: {
        fontSize: 14,
        color: colors.textMuted,
        fontWeight: "600",
        letterSpacing: 0.3,
    },
    errorText: {
        fontSize: 14,
        color: colors.danger,
        fontWeight: "600",
        textAlign: "center",
        paddingHorizontal: 32,
        lineHeight: 22,
    },
    pageHeader: {
        marginBottom: 20,
        marginTop: 50,
    },
    pageOverline: {
        fontSize: 10,
        fontWeight: "700",
        letterSpacing: 1.8,
        color: colors.textMuted,
        marginBottom: 4,
    },
    pageTitle: {
        fontSize: 26,
        fontWeight: "800",
        color: colors.textPrimary,
        letterSpacing: 0.2,
    },
    outerWrapper: {
        backgroundColor: colors.white,
        overflow: "hidden",
        borderRadius: 16,
        marginBottom: 20,
    },
    accentBar: {
        height: 4,
        backgroundColor: colors.primary,
    },
    cardInner: {
        padding: 20,
    },
    wrapper: {
        backgroundColor: colors.white,
        borderRadius: 16,
        padding: 20,
        marginBottom: 24,
    },

    overline: {
        fontSize: 10,
        fontWeight: "700",
        letterSpacing: 1.6,
        color: colors.textMuted,
        marginBottom: 2,
    },
    sectionTitle: {
        fontSize: 17,
        fontWeight: "800",
        color: colors.textPrimary,
        letterSpacing: 0.2,
    },
    fieldLabel: {
        fontSize: 10,
        fontWeight: "700",
        letterSpacing: 1.5,
        color: colors.textMuted,
        textTransform: "uppercase",
    },
    fieldGap: {
        marginBottom: 10,
    },

    badge: {
        gap: 5,
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 20,
        flexShrink: 0,
    },
    badgeText: {
        fontSize: 11,
        fontWeight: "700",
        letterSpacing: 0.4,
    },
    chip: {
        gap: 5,
        borderRadius: 8,
        paddingHorizontal: 10,
        paddingVertical: 5,
    },
    chipText: {
        fontSize: 12,
        fontWeight: "700",
        letterSpacing: 0.3,
    },

    metaLabel: {
        fontSize: 10,
        fontWeight: "600",
        letterSpacing: 0.8,
        color: colors.textMuted,
        textTransform: "uppercase",
    },
    metaValue: {
        fontSize: 13,
        fontWeight: "700",
        letterSpacing: 0.1,
    },

    sectionIconWrap: {
        width: 42,
        height: 42,
        borderRadius: 11,
        backgroundColor: "rgba(9,99,126,0.09)",
        justifyContent: "center",
        alignItems: "center",
        flexShrink: 0,
    },

    descIcon: {
        marginTop: 2,
    },
    metaGrid: {
        backgroundColor: colors.background,
        borderRadius: 12,
        paddingVertical: 14,
        paddingHorizontal: 14,
    },
    metaGridDivider: {
        width: 1,
        backgroundColor: colors.border,
        alignSelf: "stretch",
        marginHorizontal: 12,
    },

    decisionCard: {
        padding: 14,
        borderRadius: 14,
        borderWidth: 2,
        gap: 12,
    },
    decisionIconCircle: {
        width: 38,
        height: 38,
        borderRadius: 10,
        justifyContent: "center",
        alignItems: "center",
        flexShrink: 0,
    },
    decisionTitle: {
        fontSize: 14,
        fontWeight: "700",
        letterSpacing: 0.1,
    },
    decisionSub: {
        fontSize: 12,
        fontWeight: "400",
        lineHeight: 16,
    },

    charCount: {
        fontSize: 11,
        fontWeight: "600",
        letterSpacing: 0.3,
    },
    textArea: {
        fontSize: 14,
        lineHeight: 22,
        textAlignVertical: "top",
    },


    submitBtn: {
        paddingVertical: 18,
        paddingHorizontal: 24,
        borderRadius: 16,
        backgroundColor: colors.textMuted,
        marginTop: 50,
    },
    submitApprove: {
        backgroundColor: colors.primary,
    },
    submitRedo: {
        backgroundColor: colors.warning,
    },
    submitDisabled: {
        opacity: 0.38,
    },
    submitIconWrap: {
        width: 28,
        height: 28,
        borderRadius: 8,
        backgroundColor: "rgba(255,255,255,0.15)",
        justifyContent: "center",
        alignItems: "center",
    },
    submitLabel: {
        fontSize: 15,
        fontWeight: "800",
        color: colors.white,
        letterSpacing: 0.3,
    },

    qrWrapper: {
        backgroundColor: colors.white,
        borderRadius: 16,
        overflow: "hidden",
        marginBottom: 24
    },
    qrInner: {
        padding: 16,
        backgroundColor: colors.white,
        borderRadius: 12,
    },
    qrOuter: {
        padding: 6,
        borderRadius: 18,
        backgroundColor: colors.background,
        marginBottom: 24,
        shadowColor: colors.primary,
        shadowOffset: {width: 0, height: 4},
        shadowOpacity: 0.10,
        shadowRadius: 12,
        elevation: 4,
    },
    qrCenteredContent: {
        padding: 24,
        paddingTop: 28,
        alignItems: "center",
        gap: 0,
    },
    qrTitle: {
        fontSize: 22,
        fontWeight: "bold",
        color: colors.textPrimary,
        letterSpacing: 0.2,
        marginBottom: 8,
        marginTop: 24,
    },
    qrSubtitle: {
        lineHeight: 20,
        maxWidth: 260,
        marginBottom: 28,
    },
    scanHint: {
        gap: 8,
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 10,
        marginBottom: 20,
    },
    scanHintText: {
        flex: 1,
        lineHeight: 18,
    },
    hintRow: {
        gap: 8,
        paddingTop: 4,
    },
    hintIconTop: {
        marginTop: 1,
        flexShrink: 0,
    },
    hintText: {
        flex: 1,
        lineHeight: 18,
    },

};
