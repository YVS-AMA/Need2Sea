import { seedShipTypes } from './seedShipTypes'
import { seedTasks } from './seedTasks'
import seedTaskAttempts from "@/src/databaseConfig/seed/seedTaskAttempts";

export async function seedAll() {
    try {
        console.log('Seeding database...')
        await seedShipTypes()
        console.log('Ship types seeded...')
        await seedTasks()
        console.log('Cadets tasks seeded...')
        await seedTaskAttempts()
        console.log('Task attempts seeded...')
    } catch (e) {
        console.error('Error in seedAll:', e)
        throw e
    }
}