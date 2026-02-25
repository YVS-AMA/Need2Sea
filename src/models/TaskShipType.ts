import { Model } from '@nozbe/watermelondb'
import { Relation } from '@nozbe/watermelondb'
import type Task from './Task'
import type ShipType from './ShipType'
import {date, field, immutableRelation} from "@nozbe/watermelondb/decorators";

export default class TaskShipType extends Model {
    static table = 'task_ship_types'

    static associations = {
        tasks:      { type: 'belongs_to' as const, key: 'task_id' },
        ship_types: { type: 'belongs_to' as const, key: 'ship_type_id' },
    }

    @field('task_id')      taskId!: string
    @field('ship_type_id') shipTypeId!: string
    @date('created_at')    createdAt!: Date
    @date('updated_at')    updatedAt!: Date

    @immutableRelation('tasks',      'task_id')      task!: Relation<Task>
    @immutableRelation('ship_types', 'ship_type_id') shipType!: Relation<ShipType>
}
