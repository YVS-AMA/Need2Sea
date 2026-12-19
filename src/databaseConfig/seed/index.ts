import { seedShipTypes } from './seedShipTypes'
import { seedTasks } from './seedTasks'
import seedTaskAttempts from "@/src/databaseConfig/seed/seedTaskAttempts";

/**
 * Demo records (fake completed task attempts) are only seeded when the app is
 * built with EXPO_PUBLIC_DEMO_DATA=true. A normal build seeds the reference
 * catalogue only (ship types, competencies, tasks), so a real cadet never
 * starts with tasks they did not do.
 */
export const isDemoDataEnabled = process.env.EXPO_PUBLIC_DEMO_DATA === 'true'

export async function seedAll() {
    try {
        console.log('Seeding database...')
        await seedShipTypes()
        console.log('Ship types seeded...')
        await seedTasks()
        console.log('Tasks seeded...')

        if (isDemoDataEnabled) {
            await seedTaskAttempts()
            console.log('Demo task attempts seeded...')
        }
    } catch (e) {
        console.error('Error in seedAll:', e)
        throw e
    }
}
