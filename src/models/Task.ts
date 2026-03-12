import { Model } from '@nozbe/watermelondb'
import { field, date, children, lazy } from '@nozbe/watermelondb/decorators'
import { Query, Q } from '@nozbe/watermelondb'
import type TaskShipType from './TaskShipType'
import type TaskAttempt from './TaskAttempt'
import type ShipType from './ShipType'

export default class Task extends Model {
    static table = 'tasks'

    static associations = {
        task_ship_types: { type: 'has_many' as const, foreignKey: 'task_id' },
        task_attempts:   { type: 'has_many' as const, foreignKey: 'task_id' },
    }

    @field('title')       title!: string
    @field('description') description!: string
    @field('category')    category!: string
    @field('isStarred')    isStarred!: boolean
    @date('created_at')   createdAt!: Date
    @date('updated_at')   updatedAt!: Date

    @children('task_ship_types') taskShipTypes!: Query<TaskShipType>
    @children('task_attempts')   taskAttempts!: Query<TaskAttempt>

    @lazy
    completedAttempts = this.collections.get<TaskAttempt>('task_attempts')
        .query(Q.where('status', 'completed'), Q.where('task_id', this.id))


    @lazy
    shipTypes = this.collections
        .get<ShipType>('ship_types')
        .query(Q.on('task_ship_types', 'task_id', this.id))

    async getTotalHours() {
        const attempts = await this.taskAttempts.fetch()
        return attempts.reduce((total, attempt) =>
            total + attempt.durationInHours, 0)
    }

}
