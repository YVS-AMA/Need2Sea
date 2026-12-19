import { schemaMigrations } from '@nozbe/watermelondb/Schema/migrations'

export default schemaMigrations({
    migrations: [
        // Schema version 3 is the baseline. To change the schema: bump the
        // version in schema.ts and add a step here, for example
        // { toVersion: 4, steps: [addColumns({ table: 'tasks', columns: [...] })] }
    ],
})