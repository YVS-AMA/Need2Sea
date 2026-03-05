import {appSchema, tableSchema} from '@nozbe/watermelondb'

export default appSchema({
    version: 1,
    tables: [

        // Student schema
        tableSchema({
            name: 'user_informations',
            columns: [
                { name: 'name', type: 'string' },
                { name: 'address', type: 'string' },
                { name: 'birthdate', type: 'number' },
                { name: 'seafarers_book_nr', type: 'string' },
                { name: 'profile_photo_uri', type: 'string' },
                { name: 'institution', type: 'string' },
                { name: 'email_address', type: 'string' },
                { name: 'phone_number', type: 'string' },
                { name: 'role', type: 'string' },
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
            name: 'journeys',
            columns: [
                { name: 'journey_id', type: 'string', isIndexed: true },
                { name: 'imo_number', type: 'string', isIndexed: true },
                { name: 'ship_name', type: 'string' },
                { name: 'ship_callsign', type: 'string' },
                { name: 'name_supervising_officer', type: 'string' },
                { name: 'name_captain', type: 'string' },
                { name: 'start_date', type: 'number' },
                { name: 'end_date', type: 'number' },
                { name: 'is_active', type: 'boolean' },
                { name: 'created_at', type: 'number' },
                { name: 'updated_at', type: 'number' },
                { name: 'ship_type_id', type: 'string', isIndexed: true },
            ]

        })
    ]
})