import { database } from '../index.native'
import { parseCSV } from './csvParser'
import {Asset} from "expo-asset";
import ShipType from '@/src/models/ShipType'

export async function seedShipTypes() {
    try {
        const collection = database.collections.get<ShipType>('ship_types')

        const existingCount = await collection.query().fetchCount()

        if (existingCount > 0) {
            console.log(`Ship types already seeded (${existingCount} records). Skipping.`)
            return
        }

        console.log('Seeding ship types...')

        const asset = Asset.fromModule(require('@/assets/seed-data/MarineTraffic_Ship_Types.csv'))
        await asset.downloadAsync()

        if (!asset.localUri) throw new Error('Asset failed to download — localUri is null')

        const response = await fetch(asset.localUri)
        const csvText = await response.text()
        const rows = parseCSV(csvText, ";")

        await database.write(async () => {
            const records = rows.map(row =>
                collection.prepareCreate((rec: any) => {
                    rec._raw.id = String(row.ID)
                    rec.shipType = row.TYPE_GROUPED_NAME
                    rec.createdAt = new Date()
                    rec.updatedAt = new Date()
                })
            )
            await database.batch(...records)
        })

        console.log(`Seeded ${rows.length} ship types`)
    } catch (e) {
        console.error('Error in seedShipTypes:', e)
        throw e
    }
}