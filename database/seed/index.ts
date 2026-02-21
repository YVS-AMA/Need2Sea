import { seedShipTypes } from './seedShipTypes'
import { seedTasks } from './seedTasks'

const SHIP_TYPES = 'MarineTraffic_Ship_Types.csv'
const HYDRO = 'section_3_tasks.csv'
const CADETS = 'section_7_tasks_with_compatible_ship_types.csv'

export async function seedAll() {
    try {
        console.log('Seeding database...')
        await seedShipTypes(SHIP_TYPES)
        console.log('Ship types seeded...')
        await seedTasks(HYDRO)
        console.log('Hydro tasks seeded...')
        await seedTasks(CADETS)
        console.log('Cadets tasks seeded...')
    } catch (e) {
        console.error('Error in seedAll:', e)
        throw e
    }
}