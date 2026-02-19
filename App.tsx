import React, { useEffect, useState } from 'react';
import {NavigationContainer, NavigationContainerRef} from "@react-navigation/native";
import config from "./tamagui.config"
import {TamaguiProvider, View} from "tamagui";
import MainStack, {RootStackParamList} from "@/src/navigation/MainStack";
import Navbar from "@/src/components/cadets/Navbar";


export const navigationRef = React.createRef<NavigationContainerRef<RootStackParamList>>();

export default function App() {
    const [loading, setLoading] = useState(true);
    const [currentRoute, setCurrentRoute] = useState<string>("Home");


    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 1000);
        return () => clearTimeout(timer);
    }, []);

    if (loading) {
        return null;
    }

    return (
        <TamaguiProvider config={config} defaultTheme="light">
            <NavigationContainer
                ref={navigationRef} onStateChange={() => {
                    const route = navigationRef.current?.getCurrentRoute();
                    if (route?.name) setCurrentRoute(route.name);
                }}
            >
                <View style={{ flex: 1 }}>
                    <MainStack />
                    <Navbar currentRoute={currentRoute} />
                </View>
            </NavigationContainer>
        </TamaguiProvider>
    );
}

