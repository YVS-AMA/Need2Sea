import React, { useEffect, useState } from 'react';
import { SafeAreaView, View, StyleSheet } from 'react-native';
import { theme } from '@/src/constants/theme';
import HomePageCadets from "@/src/pages/cadets/HomePage";
// import { LoadingPage } from '@/src/pages/LoadingPage';

export default function App() {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 1000);
        return () => clearTimeout(timer);
    }, []);

    // if (loading) {
    //     return (
    //         <SafeAreaView style={[styles.safeArea, { backgroundColor: theme.colors.background }]}>
    //             <LoadingPage />
    //         </SafeAreaView>
    //     );
    // }

    return (
        <SafeAreaView style={[styles.safeArea, { backgroundColor: theme.colors.background }]}>
            <View style={styles.container}>
                <HomePageCadets />
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: { flex: 1 },
    container: {
        flex: 1,
        padding: theme.spacing.md
    },
});
