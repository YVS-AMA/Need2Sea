import React, { useEffect, useState } from 'react';
import { SafeAreaView, View } from 'react-native';
import HomePageCadets from "@/src/pages/cadets/HomePage";
import {styles} from "@/src/constants/style";
import config from "./tamagui.config"
import {TamaguiProvider} from "tamagui";

export default function App() {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 1000);
        return () => clearTimeout(timer);
    }, []);

    if (loading) {
        return (
            <SafeAreaView>
                {/*<LoadingPage />*/}
            </SafeAreaView>
        );
    }

    return (
        <TamaguiProvider config={config} defaultTheme="light">
            <SafeAreaView>
                <View style={styles.container}>
                    <HomePageCadets />
                </View>
            </SafeAreaView>
        </TamaguiProvider>
    );
}

