import { useEffect, useState } from "react";
import {PortalProvider, TamaguiProvider, View} from "tamagui";
import { NavigationContainer } from "@react-navigation/native";
import { DatabaseProvider } from "@nozbe/watermelondb/react";
import { registerRootComponent } from "expo";
import "@tamagui/native/setup-zeego";
import { Toaster } from "sonner-native";

import config from "./tamagui.config";
import { database } from "@/src/databaseConfig/index.native";
import { navigationRef } from "@/src/refs/navigation-ref";
import {initDatabase} from "@/src/databaseConfig/initDatabase";
import RootNavigator from "@/src/navigation/RootNavigator";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { GestureHandlerRootView } from "react-native-gesture-handler";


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
    if (!ready) return;

    return (
        <GestureHandlerRootView>
            <TamaguiProvider config={config} defaultTheme="light">
                <SafeAreaProvider>
                    <PortalProvider shouldAddRootHost>
                        <DatabaseProvider database={database}>
                            <NavigationContainer ref={navigationRef}>
                                <View style={{flex: 1}}>
                                    <RootNavigator/>
                                    <Toaster/>
                                </View>
                            </NavigationContainer>
                        </DatabaseProvider>
                    </PortalProvider>
                </SafeAreaProvider>
            </TamaguiProvider>
        </GestureHandlerRootView>
    );
}

registerRootComponent(App);