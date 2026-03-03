import { Model } from '@nozbe/watermelondb'
import { field, date, children, lazy } from '@nozbe/watermelondb/decorators'
import { Query, Q } from '@nozbe/watermelondb'
import type TaskShipType from './TaskShipType'
import type Task from './Task'

export default class ShipType extends Model {
    static table = 'ship_types'

    static associations = {
        task_ship_types: { type: 'has_many' as const, foreignKey: 'ship_type_id' },
        journeys: { type: 'has_many' as const, foreignKey: 'ship_type_id' }, // 👈 add this
    }

    @field('ship_type') shipType!: string
    @date('created_at') createdAt!: Date
    @date('updated_at') updatedAt!: Date

    @children('task_ship_types') taskShipTypes!: Query<TaskShipType>

    @lazy
    tasks = this.collections
        .get<Task>('tasks')
        .query(Q.on('task_ship_types', 'ship_type_id', this.id))
}
