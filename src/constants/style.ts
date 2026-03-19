import {Dimensions, Platform, StyleSheet} from 'react-native';

const { width } = Dimensions.get("window");
export const NAVBAR_WIDTH = width * 0.82;

export const colors = {
    primary:         '#09637E',
    secondary:       '#088395',
    accent:          '#7AB2B2',

    background:      '#EBF4F6',
    white:           '#FFFFFF',
    surface:         'rgba(248,250,252,0.92)',

    textPrimary:     '#1E293B',
    textSecondary:   '#64748B',
    textMuted:       '#94A3B8',

    border:          '#E8E8E8',
    success:         '#059669',
    warning:         '#F59E0B',
    info:            '#3B82F6',
    danger:          '#EF4444',

    star:            '#EAB308',

    // NAVBAR
    glass: {
        background:  'rgba(248,250,252,0.35)',
        border:      'rgba(255,255,255,0.55)',
        topLine:     'rgba(255,255,255,0.90)',
        pill:        'rgba(255,255,255,0.82)',
        pillBorder:  'rgba(255,255,255,0.95)',
        pillShadow:  'rgba(8,131,149,0.12)',
        androidBg:   'rgba(255,255,255,0.88)',
        inactiveIcon:'rgba(30,41,59,0.45)',
    },
};

export const competenceColors = {
    "1": "#c62e2e",
    "2": "#2563EB",
    "3": "#ff872a",
    "4": "#059669",
    "5": "#7C3AED",
    "6": "#59d9ff",
    "7": "#09637E",
    "8": "#EAB308",
    "9": "#8ddc2e",
    "10": "#088395",
}


export const navbarStyles = StyleSheet.create({

    wrapper: {
        position:   'absolute',
        bottom:     28,
        left:       0,
        right:      0,
        alignItems: 'center',
        zIndex:     100,
    },

    shadow: {
        borderRadius:   32,
        shadowColor:    '#1E293B',
        shadowOpacity:  0.18,
        shadowRadius:   28,
        shadowOffset:   { width: 0, height: 12 },
        elevation:      18,
    },

    blur: {
        flexDirection:   'row',
        width:           NAVBAR_WIDTH,
        borderRadius:    32,
        overflow:        'hidden',
        paddingVertical: 10,
        paddingHorizontal: 6,
        position:        'relative',
        borderWidth:     0.8,
        borderColor:     colors.glass.border,
        backgroundColor: Platform.OS === 'android' ? colors.glass.androidBg : undefined,
    },

    glassTint: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: colors.glass.background,
        borderRadius:    32,
    },

    topHighlight: {
        position:         'absolute',
        top:              0,
        left:             20,
        right:            20,
        height:           0.8,
        backgroundColor:  colors.glass.topLine,
        borderRadius:     1,
    },

    pill: {
        position:        'absolute',
        top:             '18%',
        height:          '64%',
        backgroundColor: colors.glass.pill,
        borderRadius:    20,
        borderWidth:     0.5,
        borderColor:     colors.glass.pillBorder,

        shadowColor:    colors.glass.pillShadow,
        shadowOpacity:  1,
        shadowRadius:   10,
        shadowOffset:   { width: 0, height: 2 },
    },

    tab: {
        flex:            1,
        alignItems:      'center',
        justifyContent:  'center',
        paddingVertical: 6,
        minHeight:       52,
        gap:             2,
    },

    label: {
        fontSize:      10.5,
        fontWeight:    '700',
        letterSpacing: 0.3,
        marginTop:     1,
        color:         colors.secondary,
    },
});

export const globalStyles = StyleSheet.create({

    scrollContent: {
        flexGrow: 1,
        alignItems: "center",
        paddingVertical: 120,
    },

    centeredContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        paddingHorizontal: 32,
    },

    screen: {
        flex:            1,
        backgroundColor: colors.white,
    },

    contentPadded: {
        paddingHorizontal: 20,
        paddingBottom:     100,
    },


    header: {
        paddingHorizontal: 20,
        paddingTop:        10,
        paddingBottom:     15,
    },

    headerTitle: {
        fontSize:   20,
        fontWeight: '700',
        color:      colors.textPrimary,
    },


    profileButton: {
        flexDirection:   'row',
        alignItems:      'center',
        backgroundColor: colors.background,
        paddingVertical: 8,
        paddingHorizontal: 12,
        borderRadius:    25,
        alignSelf:       'flex-start',
        shadowColor:     '#000',
        shadowOffset:    { width: 0, height: 2 },
        shadowOpacity:   0.10,
        shadowRadius:    4,
        elevation:       3,
    },

    profileAvatar: {
        width:           40,
        height:          40,
        borderRadius:    20,
        backgroundColor: colors.white,
        justifyContent:  'center',
        alignItems:      'center',
        marginRight:     10,
    },

    profileName: {
        fontSize:    16,
        fontWeight:  '600',
        color:       colors.primary,
        marginRight: 8,
    },


    heroCard: {
        backgroundColor: colors.secondary,
        borderRadius:    20,
        padding:         24,
        marginBottom:    20,
        shadowColor:     '#000',
        shadowOffset:    { width: 0, height: 4 },
        shadowOpacity:   0.15,
        shadowRadius:    8,
        elevation:       5,
    },

    heroTitle: {
        fontSize:     24,
        fontWeight:   'bold',
        color:        colors.white,
        marginBottom: 6,
    },

    heroSubtitle: {
        fontSize: 16,
        color:    colors.background,
    },


    statsRow: {
        flexDirection:  'row',
        justifyContent: 'space-between',
        marginBottom:   24,
    },

    statCard: {
        flex:          1,
        marginHorizontal: 5,
        borderRadius:  16,
        padding:       16,
        alignItems:    'center',
        shadowColor:   '#000',
        shadowOffset:  { width: 0, height: 2 },
        shadowOpacity: 0.10,
        shadowRadius:  4,
        elevation:     3,
    },

    statNumber: {
        fontSize:   24,
        fontWeight: 'bold',
        color:      colors.primary,
        marginTop:  8,
    },

    statLabel: {
        fontSize:  12,
        color:     colors.primary,
        marginTop: 4,
    },


    section: {
        marginBottom: 20,
    },

    sectionTitle: {
        fontSize:     20,
        fontWeight:   'bold',
        color:        colors.textPrimary,
        marginBottom: 12,
    },


    activityCard: {
        flexDirection:  'row',
        alignItems:     'center',
        backgroundColor: colors.white,
        borderRadius:   12,
        padding:        14,
        marginBottom:   10,
        borderWidth:    1,
        borderColor:    colors.border,
        shadowColor:    '#000',
        shadowOffset:   { width: 0, height: 1 },
        shadowOpacity:  0.05,
        shadowRadius:   3,
        elevation:      2,
    },

    activityIcon: {
        width:         44,
        height:        44,
        borderRadius:  12,
        justifyContent:'center',
        alignItems:    'center',
        marginRight:   12,
    },

    activityBody: {
        flex: 1,
    },

    activityTitle: {
        fontSize:     15,
        fontWeight:   '600',
        color:        colors.textPrimary,
        marginBottom: 4,
    },

    activitySubtitle: {
        fontSize: 13,
        color:    colors.textSecondary,
    },


    badge: {
        backgroundColor:  colors.info,
        borderRadius:     12,
        paddingHorizontal: 12,
        paddingVertical:  4,
        minWidth:         32,
        alignItems:       'center',
    },

    badgeText: {
        fontSize:   14,
        fontWeight: '700',
        color:      colors.white,
    },

    priorityBadge: {
        paddingHorizontal: 8,
        paddingVertical:   4,
        borderRadius:      6,
    },

    priorityText: {
        fontSize:   10,
        fontWeight: '700',
        color:      colors.white,
    },


    completedOverlay: {
        borderLeftColor: colors.success,
        opacity:         0.70,
    },

    completedText: {
        textDecorationLine: 'line-through',
        color:              colors.textMuted,
    },

    description: {
        fontSize:    14,
        color:       colors.textSecondary,
        marginBottom: 8,
        lineHeight:  20,
    },


    seeMoreButton: {
        flexDirection:  'row',
        alignItems:     'center',
        justifyContent: 'center',
        backgroundColor: '#F3F4F6',
        borderRadius:   12,
        padding:        16,
        marginTop:      4,
    },

    seeMoreText: {
        fontSize:    16,
        fontWeight:  '600',
        color:       colors.info,
        marginRight: 8,
    },

    emptyContainer: {
        backgroundColor: '#F9FAFB',
        borderRadius:    12,
        padding:         24,
        alignItems:      'center',
    },

    emptyText: {
        fontSize:   14,
        color:      colors.textMuted,
        fontStyle:  'italic',
    },

    modalOverlay: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.4)",
        justifyContent: "flex-end",
    },
    modalSheet: {
        backgroundColor: colors.white,
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        padding: 24,
        maxHeight: "60%",
    },
    modalOption: {
        paddingVertical: 14,
        paddingHorizontal: 8,
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: colors.surface,
    },
    modalOptionSelected: {
        backgroundColor: colors.background,
        borderRadius: 8,
    },

    // Use on View
    divider: {
        height: StyleSheet.hairlineWidth,
        backgroundColor: "#e5e7eb",
        marginBottom: 4,
    },
});