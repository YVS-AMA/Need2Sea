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

        }),
        tableSchema({
            name: 'ship_information',
            columns: [
                { name: 'length_overall', type: 'number' },
                { name: 'breadth', type: 'number' },
                { name: 'depth', type: 'number' },
                { name: 'summer_draft', type: 'number' },
                { name: 'summer_freeboard', type: 'number' },
                { name: 'gross_tonnage', type: 'number' },
                { name: 'deadweight', type: 'number' },
                { name: 'light_displacement', type: 'number' },
                { name: 'fresh_water_allowance', type: 'number' },
                { name: 'immersion_at_load_draft', type: 'number' },
                { name: 'trimming_moment', type: 'number' },
                { name: 'grain_liquid_capacity', type: 'number' },
                { name: 'synthetic_fibre_mooring_ropes', type: 'number' },
                { name: 'wires_mooring_ropes', type: 'number' },
                { name: 'towing_spring_mooring_ropes', type: 'number' },
                { name: 'fire_wire_mooring_ropes', type: 'number' },
                { name: 'lifeboats', type: 'number' },
                { name: 'life_rafts', type: 'number' },
                { name: 'capacity_per_boat', type: 'number' },
                { name: 'capacity_per_life_raft', type: 'number' },
                { name: 'lifebuoys', type: 'number' },
                { name: 'survival_suits', type: 'number' },
                { name: 'water_extinguishers_count', type: 'number' },
                { name: 'water_extinguishers_volume', type: 'number' },
                { name: 'foam_extinguishers_count', type: 'number' },
                { name: 'foam_extinguishers_volume', type: 'number' },
                { name: 'dry_powder_extinguishers_count', type: 'number' },
                { name: 'dry_powder_extinguishers_volume', type: 'number' },
                { name: 'co2_extinguishers_count', type: 'number' },
                { name: 'co2_extinguishers_volume', type: 'number' },
                { name: 'fire_hoses_count', type: 'number' },
                { name: 'fire_hoses_diameter', type: 'number' },
                { name: 'breathing_apparatus', type: 'number' },
                { name: 'fire_fighters_outfit', type: 'number' },
                { name: 'derricks_cranes', type: 'number' },
                { name: 'winches', type: 'string' },
                { name: 'other_cargo_equipment', type: 'string' },
                { name: 'ballast_tanks', type: 'number' },
                { name: 'cargo_tanks', type: 'number' },
                { name: 'cargo_pumps', type: 'number' },
                { name: 'pipelines', type: 'string' },
                { name: 'anchor_port', type: 'number' },
                { name: 'anchor_starboard', type: 'number' },
                { name: 'anchor_spare', type: 'number' },
                { name: 'cable_diameter', type: 'number' },
                { name: 'cable_length', type: 'number' },
                { name: 'navigational_equipment', type: 'string' },
                { name: 'journey_id', type: 'string', isIndexed: true },
            ],
        }),
    ]
})