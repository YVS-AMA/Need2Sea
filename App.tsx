import React, { useEffect, useState } from 'react';
import {NavigationContainer, NavigationContainerRef} from "@react-navigation/native";
import config from "./tamagui.config"
import {TamaguiProvider, View} from "tamagui";
import MainStack, {RootStackParamList} from "@/src/navigation/MainStack";
import Navbar from "@/src/components/cadets/Navbar";


export const navigationRef = React.createRef<NavigationContainerRef<RootStackParamList>>();
import { useEffect, useState } from 'react'
import {View, Text, StyleSheet} from 'react-native'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { seedAll } from './database/seed'
import {database} from "./database/index.native";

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
  const [ready, setReady] = useState(false)

  useEffect(() => {
    async function init() {
      await AsyncStorage.clear();
      await database.write(async () => { await database.unsafeResetDatabase() })
      console.log('Checking AsyncStorage for has_seeded...')
      const hasSeeded = await AsyncStorage.getItem('has_seeded')
      console.log('has_seeded:', hasSeeded)

      if (!hasSeeded) {
        try {
          await seedAll()
          await AsyncStorage.setItem('has_seeded', 'true')
        } catch (e) {
          console.error('Seeding error in App.tsx:', e)
        }
      }

      setReady(true)
    }

    init()
  }, [])

  if (!ready) {
    return <Text>Loading…</Text>
  }

  return (
    <View style={styles.container}>
      <Text>Open up App.tsx to start working on your app! hi guys lol</Text>
    </View>
  );
}

