import { StyleSheet } from 'react-native';
import {colors} from "@/src/constants/style";

export const TILES = [
    {
        key:     'ship',
        label:   'Ship\nInformation',
        pageName: 'ShipInformation',
        icon:    'boat',
        color:   '#0E7490',
        light:   '#CFFAFE',
        accent:  '#06B6D4',
        availableInOverview: false,
    },
    {
        key:     'tasks',
        label:   'Tasks',
        pageName: 'Tasks',
        icon:    'checkbox',
        color:   '#0F766E',
        light:   '#CCFBF1',
        accent:  '#14B8A6',
        tall:    true,
        availableInOverview: false,
    },
    {
        key:     'projects',
        label:   'Projects',
        icon:    'folder-open',
        color:   '#1D4ED8',
        light:   '#DBEAFE',
        accent:  '#3B82F6',
        availableInOverview: true,
    },
    {
        key:     'colregs',
        label:   'COLREGS',
        icon:    'compass',
        color:   '#7C3AED',
        light:   '#EDE9FE',
        accent:  '#8B5CF6',
        availableInOverview: true,
    },
    {
        key:     'steering',
        label:   'Steering\nCertificates',
        pageName: 'SteeringCertificates',
        icon:    'ribbon',
        color:   '#B45309',
        light:   '#FEF3C7',
        accent:  '#F59E0B',
        availableInOverview: true,
    },
]

export const tileStyles = StyleSheet.create({
    card: {
        borderRadius: 26,
        padding: 18,
        minHeight: 170,
        justifyContent: "space-between",
        overflow: "hidden",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.06,
        shadowRadius: 16,
        elevation: 4,
    },
    glow: {
        position: "absolute",
        width: 140,
        height: 140,
        borderRadius: 70,
        right: -40,
        top: -40,
        opacity: 0.18,
    },
    iconBox: {
        width: 52,
        height: 52,
        borderRadius: 16,
        justifyContent: "center",
        alignItems: "center",

        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.18,
        shadowRadius: 8,
        elevation: 4,
    },
    label: {
        fontSize: 20,
        fontWeight: "700",
        lineHeight: 24,
        marginTop: 14,
    },
    subLabel: {
        fontSize: 12,
        color: "#64748B",
        marginTop: 4,
    }
});

export const pageStyles = StyleSheet.create({
    safe: {
        flex:            1,
        backgroundColor: colors.background,
    },
    header: {
        flexDirection:   'row',
        alignItems:      'center',
        justifyContent:  'space-between',
        paddingHorizontal: 20,
        paddingTop:      8,
        paddingBottom:   12,
    },
    chatBtn: {
        width:           40,
        height:          40,
        borderRadius:    20,
        backgroundColor: colors.white,
        justifyContent:  'center',
        alignItems:      'center',
        shadowColor:     '#000',
        shadowOffset:    { width: 0, height: 2 },
        shadowOpacity:   0.10,
        shadowRadius:    6,
        elevation:       3,
    },
    unreadDot: {
        position:        'absolute',
        top:             8,
        right:           8,
        width:           8,
        height:          8,
        borderRadius:    4,
        backgroundColor: colors.danger,
        borderWidth:     1.5,
        borderColor:     colors.white,
    },
    scroll: {
        flex: 1,
    },
    scrollContent: {
        paddingHorizontal: 20,
        paddingBottom:     120,
    },
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        rowGap: 18,
    },
    tileContainer: {
        width: '48%',
        marginBottom: 6,
    },
    wideTileWrapper: {
        marginTop: 10,
        width: '100%',
    },
    sectionLabel: {
        fontSize: 12,
        fontWeight: '700',
        letterSpacing: 1.4,
        textTransform: 'uppercase',
        color: colors.textSecondary,
        marginBottom: 14,
        marginTop: 22,
    },
    column: {
        flex: 1,
    },
});
