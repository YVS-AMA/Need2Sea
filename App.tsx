import { useEffect, useState } from 'react'
import {View, Text, StyleSheet, Button} from 'react-native'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { seedAll } from './database/seed'
import {database} from "./database/index.native";

export default function App() {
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

      setReady(true) // Always set ready, even if seeding fails
    }

    init()
  }, [])

  if (!ready) {
    return <Text>Loading…</Text>
  }

  return (
    <View style={styles.container}>
      <Text>Open up App.tsx to start working on your app! hi guys lol</Text>
      <Button title="Reset Seed" onPress={() => AsyncStorage.clear()} />
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
})