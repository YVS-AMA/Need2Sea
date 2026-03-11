import {appSchema, tableSchema} from '@nozbe/watermelondb'

export default appSchema({
    version: 1,
    tables: [

        // Student schema
        tableSchema({
            name: 'user_informations',
            columns: [
                { name: 'student_name', type: 'string' },
                { name: 'address', type: 'string' },
                { name: 'birthdate', type: 'number' },
                { name: 'seafarers_book_nr', type: 'string' },
                { name: 'profile_photo_uri', type: 'string' },
                { name: 'created_at', type: 'number' },
                { name: 'updated_at', type: 'number' },
            ]
        }),
        tableSchema({
            name: 'ship_types',
            columns: [
                { name: 'ship_type', type: 'string' },
                { name: 'created_at', type: 'number' },
                { name: 'updated_at', type: 'number' },
            ]
        }),
        tableSchema({
            name: 'tasks',
            columns: [
                { name: 'title', type: 'string' },
                { name: 'description', type: 'string' },
                { name: 'category', type: 'string' },
                { name: 'isStarred', type: 'boolean' },
                { name: 'created_at', type: 'number' },
                { name: 'updated_at', type: 'number' },
            ]
        }),
        tableSchema({
            name: 'task_attempts',
            columns: [
                { name: 'task_id', type: 'string', isIndexed: true },
                { name: 'status', type: 'string', isIndexed: true },
                { name: 'signed_by', type: 'string', isOptional: true },
                { name: 'signed_at', type: 'number', isOptional: true },
                { name: 'completed_at', type: 'number' },
                { name: 'supervisor_notes', type: 'string', isOptional: true },
                { name: 'created_at', type: 'number' },
                { name: 'updated_at', type: 'number' },
            ]
        }),
        tableSchema({
            name: 'task_attempt_messages',
            columns: [
                { name: 'hash_algorithm', type: 'string' },
                { name: 'data_hash', type: 'string' },
                { name: 'device_id', type: 'string', isIndexed: true },
                { name: 'task_attempt_id', type: 'string', isIndexed: true },
                { name: 'status', type: 'string', isIndexed: true },
                { name: 'created_at', type: 'number' },
                { name: 'updated_at', type: 'number' },
            ]
        }),
        tableSchema({
            name: 'task_ship_types',
            columns: [
                { name: 'task_id', type: 'string', isIndexed: true },
                { name: 'ship_type_id', type: 'string', isIndexed: true },
                { name: 'created_at', type: 'number' },
                { name: 'updated_at', type: 'number' },
            ]
        }),
        tableSchema({
            name: 'voyage',
            columns: [
                { name: 'voyage_id', type: 'string', isIndexed: true },
                { name: 'voyage_type', type: 'string' },
                { name: 'starting_time', type: 'number' },
                { name: 'ending_time', type: 'number' },
                { name: 'start_location', type: 'string' },
                { name: 'start_country', type: 'string' },
                { name: 'end_location', type: 'string' },
                { name: 'end_country', type: 'string' },
                { name: 'remarks', type: 'string', isOptional: true },
                { name: 'status', type: 'string' },
            ],

        }),

    ]
})