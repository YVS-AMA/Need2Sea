import {useEffect, useState} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { TamaguiProvider, View, YStack, Text, Button, ScrollView, Input } from "tamagui";
import config from "./tamagui.config";import {NavigationContainer} from "@react-navigation/native";
import {navigationRef} from "@/src/refs/navigation-ref";
import MainStack from "@/src/navigation/MainStack";
import Navbar from "@/src/components/cadets/Navbar";
import {database} from "@/src/databaseConfig/index.native";
import {seedAll} from "@/src/databaseConfig/seed";
import '@tamagui/native/setup-zeego';
import {registerRootComponent} from "expo";
import { getSelectedShipTypeId, setSelectedShipTypeId } from './src/storage/shipType';


export default function App() {
    const [ready, setReady] = useState(false);
    const [currentRoute, setCurrentRoute] = useState<string>("Home");
    const [selectedShipTypeId, setSelectedShipTypeIdState] = useState<string | null>(null);
    const [shipTypes, setShipTypes] = useState<any[]>([]);
    const [shipSearch, setShipSearch] = useState('');

    useEffect(() => {
        async function init() {

            // Dev-only: reset DB (but do NOT clear AsyncStorage)
            await database.write(async () => {
                await database.unsafeResetDatabase();
            });
            await AsyncStorage.removeItem('has_seeded');

            const hasSeeded = await AsyncStorage.getItem('has_seeded');
            if (!hasSeeded) {
                try {
                    console.log('Seeding database...');
                    await seedAll();
                    await AsyncStorage.setItem('has_seeded', 'true');
                } catch (e) {
                    console.error('Seeding error in App.tsx:', e);
                }
            }
            await AsyncStorage.removeItem('selected_ship_type_id');
            //Check selected ship type
            const selected = await getSelectedShipTypeId();
            console.log('SELECTED SHIP TYPE =', selected);
            setSelectedShipTypeIdState(selected);

            const shipTypes = await database.get('ship_types').query().fetch();
            const tasks = await database.get('tasks').query().fetch();
            const links = await database.get('task_ship_types').query().fetch();
            setShipTypes(shipTypes);
            console.log('SHIP TYPES SAMPLE (first 10):');
            console.log('SHIP TYPES SAMPLE (first 10):');
            shipTypes.slice(0, 10).forEach((st, i) => {
                console.log(i, st.id, (st as any)._raw.ship_type);
            });
            console.log('COUNT ship_types =', shipTypes.length);
            console.log('COUNT tasks =', tasks.length);
            console.log('COUNT task_ship_types =', links.length);
            setReady(true);
        }

        init();
    }, []);

    if (!ready) return null;
    if (!selectedShipTypeId) {
        return (
            <TamaguiProvider config={config} defaultTheme="light">
                <YStack flex={1} padding="$4" gap="$3">
                    <Text fontSize="$8" fontWeight="700">
                        Select ship type
                    </Text>

                    <Input
                        placeholder="Search ship type..."
                        value={shipSearch}
                        onChangeText={setShipSearch}
                    />

                    <ScrollView>
                        <YStack gap="$2">
                            {shipTypes
                                .filter((st) => {
                                    const label = (
                                        st.ship_type ??
                                        st._raw?.ship_type ??
                                        ""
                                    ).toLowerCase();
                                    return label.includes(
                                        shipSearch.trim().toLowerCase()
                                    );
                                })
                                .slice(0, 30)
                                .map((st) => {
                                    const label =
                                        st.ship_type ?? st._raw?.ship_type ?? st.id;

                                    return (
                                        <Button
                                            key={st.id}
                                            size="$3"
                                            onPress={async () => {
                                                await setSelectedShipTypeId(st.id);
                                                setSelectedShipTypeIdState(st.id);
                                            }}
                                        >
                                            {label}
                                        </Button>
                                    );
                                })}
                        </YStack>
                    </ScrollView>
                </YStack>
            </TamaguiProvider>
        );
    }
    return (
        <TamaguiProvider config={config} defaultTheme="light">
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
        </TamaguiProvider>
    );
}

registerRootComponent(App);