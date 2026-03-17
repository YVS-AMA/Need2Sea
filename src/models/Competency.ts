import { Model, Query } from '@nozbe/watermelondb'
import { date, field, children } from '@nozbe/watermelondb/decorators'
import type Task from './Task'

export default class Competency extends Model {
    static table = 'competencies'

    static associations = {
        tasks: { type: 'has_many' as const, foreignKey: 'competency_id' },
    }

    @field('name')      competencyName!: string
    @date('created_at') createdAt!: Date
    @date('updated_at') updatedAt!: Date

    @children('tasks') tasks!: Query<Task>
}