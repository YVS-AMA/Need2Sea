import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { theme } from '@/src/constants/theme';

export function HomePageCadets() {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Welcome, Cadets!</Text>
            <Text style={styles.subtitle}>Mobile app is working ✅</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: theme.spacing.lg,
        backgroundColor: theme.colors.background,
    },
    title: {
        fontSize: theme.typography.h1.fontSize,
        fontWeight: theme.typography.h1.fontWeight as any,
        color: theme.colors.text,
        marginBottom: theme.spacing.md,
    },
    subtitle: {
        fontSize: theme.typography.body.fontSize,
        color: theme.colors.textSecondary,
        textAlign: 'center',
    },
});
