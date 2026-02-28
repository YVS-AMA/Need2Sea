import { useEffect, useState } from "react";
import { TamaguiProvider, View } from "tamagui";
import { NavigationContainer } from "@react-navigation/native";
import { DatabaseProvider } from "@nozbe/watermelondb/react";
import { registerRootComponent } from "expo";
import "@tamagui/native/setup-zeego";

import config from "./tamagui.config";
import { database } from "@/src/databaseConfig/index.native";
import { navigationRef } from "@/src/refs/navigation-ref";
import {initDatabase} from "@/src/databaseConfig/initDatabase";
import RootNavigator from "@/src/navigation/RootNavigator";

export default function App() {
    const [ready, setReady] = useState(false);

    useEffect(() => {
        console.log("App initialization started.");
        initDatabase()
            .then(() => {
                console.log("Database initialized successfully.");
                setReady(true);
            })
            .catch((e) => {
                console.error("Database initialization failed.", e);
                setReady(true);
            });
    }, []);

    console.log("App state - ready:", ready);
    if (!ready) return null;

    return (
        <TamaguiProvider config={config} defaultTheme="light">
            <DatabaseProvider database={database}>
                <NavigationContainer ref={navigationRef}>
                    <View style={{ flex: 1 }}>
                        <RootNavigator />
                    </View>
                </NavigationContainer>
            </DatabaseProvider>
        </TamaguiProvider>
    );
}

registerRootComponent(App);