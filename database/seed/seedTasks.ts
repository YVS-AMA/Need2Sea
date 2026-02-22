import { database } from '../index.native'
import { parseCSV } from './csvParser'
import { Asset } from 'expo-asset'

export async function seedTasks() {
    try {
        const collection = database.collections.get('tasks')

        const existingCount = await collection.query().fetchCount()
        if (existingCount > 0) {
            console.log(`Tasks already seeded (${existingCount} records). Skipping.`)
            return
        }

        console.log('Seeding tasks…')

        const files = [
            {
                file: require('../../assets/seed-data/section_3_tasks.csv'), category: 'Hydrography'
            }, {
                file: require('../../assets/seed-data/section_7_tasks_with_compatible_ship_types.csv'), category: 'Cadet'
            }
        ]

        let allRows: any[] = []

        for (const { file, category } of files) {
            const asset = Asset.fromModule(file)
            await asset.downloadAsync()

            if (!asset.localUri) throw new Error('Asset failed to download — localUri is null')

            const response = await fetch(asset.localUri)
            const csvText = await response.text()

            const rows = parseCSV(csvText)
            const rowsWithCategory = rows.map(r => ({ ...r, category }))

            allRows = allRows.concat(rowsWithCategory) }

        console.log(`Parsed total ${allRows.length} task rows`)

        await database.write(async () => {
            const records = allRows.map(row =>
                collection.prepareCreate(rec => {
                    rec.title = row.Task
                    rec.description = ""
                    rec.category = row.category
                    rec.isStarred = false

                    rec.compatibleShipTypes = row.Compatible_ship_types
                        ? row.Compatible_ship_types.split(';').map(id => id.trim())
                        : []
                    // You can categorize based on competence/skill if needed

                })
            )

            await database.batch(...records)
            console.log('Batch operation completed')
        })

        console.log(`Seeded ${allRows.length} tasks`)
    } catch (error) {
        console.error('Error in seedTasks:', error)
        throw error
    }
}