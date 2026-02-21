import { database } from '../index.native'
import { parseCSV } from './csvParser'
import { Asset } from 'expo-asset'

export async function seedTasks() {
    try {
        const collection = database.collections.get('tasks')

        // 1. Skip if already seeded
        const existingCount = await collection.query().fetchCount()
        if (existingCount > 0) {
            console.log(`Tasks already seeded (${existingCount} records). Skipping.`)
            return
        }

        console.log('Seeding tasks…')

        // 2. Load both CSV files
        const files = [
            require('../../assets/seed-data/section_3_tasks.csv'),
            require('../../assets/seed-data/section_7_tasks_with_compatible_ship_types.csv')
        ]

        let allRows: any[] = []

        for (const file of files) {
            const asset = Asset.fromModule(file)
            await asset.downloadAsync()

            if (!asset.localUri) throw new Error('Asset failed to download — localUri is null')

            const response = await fetch(asset.localUri)
            const csvText = await response.text()

            const rows = parseCSV(csvText)
            allRows = allRows.concat(rows)
        }

        console.log(`Parsed total ${allRows.length} task rows`)

        // 3. Insert tasks
        await database.write(async () => {
            const records = allRows.map(row =>
                collection.prepareCreate(rec => {
                    rec.competence = Number(row.Competence)
                    rec.skill = Number(row.Skill)
                    rec.referenceNo = Number(row.Reference_no)
                    rec.title = row.Task

                    // Section 7 only — may be undefined for section 3
                    rec.compatibleShipTypes = row.Compatible_ship_types
                        ? row.Compatible_ship_types.split(';').map(id => id.trim())
                        : []

                    // You can categorize based on competence/skill if needed
                    rec.category = `competence_${row.Competence}`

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