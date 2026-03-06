import AsyncStorage from "@react-native-async-storage/async-storage";
import { database } from "@/src/databaseConfig/index.native";
import { seedAll } from "@/src/databaseConfig/seed";

export async function initDatabase() {
    // console.log("⚠️ Resetting database (DEV only)");
    // await AsyncStorage.clear();
    // await database.write(async () => {
    //     await database.unsafeResetDatabase();
    // });

    const hasSeeded = await AsyncStorage.getItem("has_seeded");

    if (!hasSeeded) {
        try {
            await seedAll();
            await AsyncStorage.setItem("has_seeded", "true");
        } catch (e) {
            console.error("Database seeding failed:", e);
            throw e;
        }
    }
}