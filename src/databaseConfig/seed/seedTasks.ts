import {database} from '../index.native'
import {parseCSV} from './csvParser'
import {Asset} from 'expo-asset'

export async function seedTasks() {
    try {
        const collection = database.collections.get('tasks')
        const taskShipTypesCollection = database.collections.get('task_ship_types')
        const competenciesCollection = database.collections.get('competencies')

        const existingCount = await collection.query().fetchCount()
        if (existingCount > 0) {
            console.log(`Tasks already seeded (${existingCount} records). Skipping.`)
            return
        }

        console.log('Seeding tasks...')

        const files = [
            {
                file: require('@/assets/seed-data/section_3_tasks.csv'), category: 'Hydrography'
            }, {
                file: require('@/assets/seed-data/section_7_tasks_with_compatible_ship_types.csv'), category: 'Cadet'
            }, {
                file: require('@/assets/seed-data/steering_certificate_tasks.csv'), category: 'Steering Certificate'}
        ]

        let allRows: any[] = []

        for (const { file, category } of files) {
            const asset = Asset.fromModule(file)
            await asset.downloadAsync()

            if (!asset.localUri) throw new Error('Asset failed to download — localUri is null')

            const response = await fetch(asset.localUri)
            const csvText = await response.text()

            const rows = parseCSV(csvText, ",")
            const rowsWithCategory = rows.map(r => ({ ...r, category }))

            allRows = allRows.concat(rowsWithCategory) }

        console.log(`Parsed total ${allRows.length} task rows`)

        await database.write(async () => {
            const taskRecords: any[] = []
            const linkRecords: any[] = []
            const competenceRecords: any[] = []
            const competenceMap = new Map<string, string>()

            const cadetRows = allRows.filter(r => r.category === 'Cadet')
            const uniqueCompetencies = [...new Set(cadetRows.map(r => r.Competence).filter(Boolean))]

            for (const competenceName of uniqueCompetencies) {
                const competenceRecord = competenciesCollection.prepareCreate((rec: any) => {
                    rec._raw.competency = competenceName
                })
                competenceRecords.push(competenceRecord)
                competenceMap.set(competenceName, competenceRecord.id)
            }

            for (const row of allRows) {
                const compatibleShipTypes: string[] = row.Compatible_ship_types
                    ? row.Compatible_ship_types.split(';').map((id: string) => id.trim()).filter(Boolean)
                    : []

                const taskRecord = collection.prepareCreate((rec: any) => {
                    rec.title = row.Task
                    rec.description = ""
                    rec.category = row.category
                    rec.isStarred = false
                    if (row.category === 'Cadet' && row.Competence) {
                        rec._raw.competency_id = competenceMap.get(row.Competence)
                    }
                })

                taskRecords.push(taskRecord)

                for (const shipTypeId of compatibleShipTypes) {
                    const linkRecord = taskShipTypesCollection.prepareCreate((rec: any) => {
                        rec.taskId = taskRecord.id
                        rec.shipTypeId = shipTypeId
                    })
                    linkRecords.push(linkRecord)
                }
            }

            await database.batch(...competenceRecords, ...taskRecords, ...linkRecords)
        })
    } catch (error) {
        console.error('Error in seedTasks:', error)
        throw error
    }
}