import { Model } from '@nozbe/watermelondb'
import { field, date, relation } from '@nozbe/watermelondb/decorators'
import TaskAttempt from "@/src/models/TaskAttempt";
import Device from "@/src/models/UserInformation";

export default class TaskAttemptMessage extends Model {
    static table = 'task_attempt_messages'

    static associations = {
        task_attempts: { type: 'belongs_to' as const, key: 'task_attempt_id' },
        devices:       { type: 'belongs_to' as const, key: 'device_id' },
    }

    @field('hash_algorithm')  hashAlgorithm!: string
    @field('data_hash')       dataHash!: string
    @field('device_id')       deviceId!: string
    @field('task_attempt_id') taskAttemptId!: string
    @field('status')          status!: string
    @date('created_at')       createdAt!: Date
    @date('updated_at')       updatedAt!: Date

    @relation('task_attempts', 'task_attempt_id') taskAttempt!: TaskAttempt
    @relation('devices',       'device_id') device!: Device
}
