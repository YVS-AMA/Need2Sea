import React, { useEffect, useState } from 'react';
import { NavigationContainer } from "@react-navigation/native";
import HomePageCadets from "@/src/pages/cadets/HomePage";
import {styles} from "@/src/constants/style";
import config from "./tamagui.config"
import {TamaguiProvider, View} from "tamagui";
import {createStackNavigator} from "@react-navigation/stack";
import {SafeAreaView} from "react-native";
import MainStack from "@/src/navigation/MainStack";


export default function App() {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 1000);
        return () => clearTimeout(timer);
    }, []);

    if (loading) {
        return null;
    }

    return (
        <TamaguiProvider config={config} defaultTheme="light">
            <NavigationContainer>
                <MainStack />
            </NavigationContainer>
        </TamaguiProvider>
    );
}

