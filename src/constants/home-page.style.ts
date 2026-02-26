import { StyleSheet } from 'react-native';
import {colors} from "@/src/constants/style";

export const TILES = [
    {
        key:     'ship',
        label:   'Ship\nInformation',
        icon:    'boat',
        color:   '#0E7490',
        light:   '#CFFAFE',
        accent:  '#06B6D4',
    },
    {
        key:     'tasks',
        label:   'Tasks',
        icon:    'checkbox',
        color:   '#0F766E',
        light:   '#CCFBF1',
        accent:  '#14B8A6',
        tall:    true,
    },
    {
        key:     'projects',
        label:   'Projects',
        icon:    'folder-open',
        color:   '#1D4ED8',
        light:   '#DBEAFE',
        accent:  '#3B82F6',
    },
    // {
    //     key:     'colregs',
    //     label:   'COLREGS',
    //     icon:    'compass',
    //     color:   '#7C3AED',
    //     light:   '#EDE9FE',
    //     accent:  '#8B5CF6',
    // },
    {
        key:     'steering',
        label:   'Steering\nCertificates',
        icon:    'ribbon',
        color:   '#B45309',
        light:   '#FEF3C7',
        accent:  '#F59E0B',
    },
]


export const tileStyles = StyleSheet.create({
    wrapper: {
        marginBottom: 14,
        flex: 1
    },
    card: {
        flex:         1,
        borderRadius: 22,
        padding: 16,
        overflow: 'hidden',
        justifyContent: 'space-between',
        shadowColor:  '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.08,
        shadowRadius: 12,
        elevation: 4,
        minHeight: 160,
    },
    circle: {
        position:     'absolute',
        width:        120,
        height:       120,
        borderRadius: 60,
        right:        -30,
        top:          -30,
    },
    iconBox: {
        width:        46,
        height:       46,
        borderRadius: 14,
        justifyContent: 'center',
        alignItems:   'center',
        shadowColor:  '#000',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.2,
        shadowRadius: 6,
        elevation:    4,
    },
    label: {
        fontSize:     21,
        fontWeight:   '700',
        letterSpacing: 0.1,
        lineHeight:   21,
        marginTop:    8,
        marginBottom: 12,
    },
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
        rowGap: 14,
    },
    tileContainer: {
        width: '48%',
    },
    wideTileWrapper: {
        marginTop: 14,
        width: '100%',
    },
    sectionLabel: {
        fontSize: 13,
        fontWeight: '700',
        letterSpacing: 1.1,
        textTransform: 'uppercase',
        color: colors.textSecondary,
        marginBottom: 16,
        marginTop: 10,
    },
    column: {
        flex: 1,
    },
});

