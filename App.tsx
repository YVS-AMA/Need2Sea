import {useEffect, useState} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {TamaguiProvider, View} from "tamagui";
import config from "./tamagui.config"
import {NavigationContainer} from "@react-navigation/native";
import {navigationRef} from "@/src/refs/navigation-ref";
import MainStack from "@/src/navigation/MainStack";
import Navbar from "@/src/components/cadets/Navbar";
import {database} from "@/src/databaseConfig/index.native";
import {seedAll} from "@/src/databaseConfig/seed";
import '@tamagui/native/setup-zeego';
import {registerRootComponent} from "expo";
import {DatabaseProvider} from "@nozbe/watermelondb/react";

export default function App() {
    const [ready, setReady] = useState(false);
    const [currentRoute, setCurrentRoute] = useState<string>("Home");

    useEffect(() => {
        async function init() {
            // Only reset DB in dev/testing — remove these for production:
            await AsyncStorage.clear();
            await database.write(async () => { await database.unsafeResetDatabase() })

            const hasSeeded = await AsyncStorage.getItem('has_seeded');
            if (!hasSeeded) {
                try {
                    await seedAll();
                    await AsyncStorage.setItem('has_seeded', 'true');
                } catch (e) {
                    console.error('Seeding error in App.tsx:', e);
                }
            }

            setReady(true);
        }

        init();
    }, []);

    if (!ready) return null;

    return (
        <TamaguiProvider config={config} defaultTheme="light">
            <DatabaseProvider database={database}>
            <NavigationContainer
                ref={navigationRef}
                onStateChange={() => {
                    const route = navigationRef.current?.getCurrentRoute();
                    if (route?.name) setCurrentRoute(route.name);
                }}
            >
                <View style={{ flex: 1 }}>
                    <MainStack />
                    <Navbar currentRoute={currentRoute} />
                </View>
            </NavigationContainer>
            </DatabaseProvider>
        </TamaguiProvider>
    );
}

registerRootComponent(App);