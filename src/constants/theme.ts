import {Platform} from "react-native";

export const theme = {
    colors: {
        primary: '#1976d2',
        secondary: '#dc004e',
        background: '#f5f5f5',
        surface: '#ffffff',
        text: '#333333',
        textSecondary: '#666666',
        error: '#d32f2f',
        border: '#e0e0e0',
    },
    spacing: {
        xs: 4,
        sm: 8,
        md: 16,
        lg: 24,
        xl: 32,
    },
    typography: {
        fontFamily: Platform.OS === 'ios' ? 'System' : 'Roboto',
        h1: { fontSize: 32, fontWeight: '700' },
        h2: { fontSize: 24, fontWeight: '700' },
        body: { fontSize: 16, fontWeight: '400' },
        caption: { fontSize: 12, fontWeight: '400' },
    },
    layout: {
        shadow: {
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.1,
            shadowRadius: 4,
            elevation: 3,
        }
    }
};

export type AppTheme = typeof theme;