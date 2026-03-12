import { Model } from '@nozbe/watermelondb'
import { field, date, children, relation } from '@nozbe/watermelondb/decorators'
import { Query, Relation } from '@nozbe/watermelondb'
import type Task from './Task'
import type TaskAttemptMessage from './TaskAttemptMessage'
import {TaskAttemptStatus} from './TaskAttemptStatus'

export default class TaskAttempt extends Model {
    static table = 'task_attempts'

    static associations = {
        tasks:                 { type: 'belongs_to' as const, key: 'task_id' },
        task_attempt_messages: { type: 'has_many' as const, foreignKey: 'task_attempt_id' },
    }

    @field('task_id')          taskId!: string
    @field('status')           status!: TaskAttemptStatus
    @field('signed_by')        signedBy!: string | null
    @field('supervisor_notes') supervisorNotes!: string | null
    @date('signed_at')         signedAt!: Date | null
    @date('completed_at')      completedAt!: Date
    @date('created_at')        createdAt!: Date
    @date('updated_at')        updatedAt!: Date

    get durationInHours(): number {
        if (!this.completedAt || !this.createdAt) return 0;
        const diffInMs = this.completedAt.getTime() - this.createdAt.getTime();
        return Math.max(0, diffInMs / (1000 * 60 * 60))
    }

    @relation('tasks', 'task_id')      task!: Relation<Task>
    @children('task_attempt_messages') messages!: Query<TaskAttemptMessage>
}
