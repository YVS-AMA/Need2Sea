import { Model } from '@nozbe/watermelondb'
import { Query } from '@nozbe/watermelondb'
import type TaskAttemptMessage from './TaskAttemptMessage'
import {children, date, field} from "@nozbe/watermelondb/decorators";

export default class UserInformation extends Model {
    static table = 'user_informations'

    static associations = {
        task_attempt_messages: { type: 'has_many' as const, foreignKey: 'device_id' },
    }

    @field('name') name!: string
    @field('address') address!: string
    @date('birthdate') birthdate!: Date
    @field('seafarers_book_nr') seafarersBookNr!: string
    @field('profile_photo_uri') profilePhotoUri!: string
    @field('institution') institution!: string
    @field('email_address') email_address!: string
    @field('phone_number') phone_number!: string
    @field('role') role!: string
    @date('created_at')    createdAt!: Date
    @date('updated_at')    updatedAt!: Date

    @children('task_attempt_messages') messages!: Query<TaskAttemptMessage>
}
