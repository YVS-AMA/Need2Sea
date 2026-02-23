import { Model } from '@nozbe/watermelondb'
import { Query } from '@nozbe/watermelondb'
import type TaskAttemptMessage from './TaskAttemptMessage'
import {children, date, field} from "@nozbe/watermelondb/decorators";

export default class Device extends Model {
    static table = 'devices'

    static associations = {
        task_attempt_messages: { type: 'has_many' as const, foreignKey: 'device_id' },
    }

    @field('student_name') studentName!: string
    @date('created_at')    createdAt!: Date
    @date('updated_at')    updatedAt!: Date

    @children('task_attempt_messages') messages!: Query<TaskAttemptMessage>
}
