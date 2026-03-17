import { Model } from '@nozbe/watermelondb';
import { field, date, readonly, relation } from '@nozbe/watermelondb/decorators';
import type ShipType from './ShipType';

export default class Journey extends Model {
    static table = 'journeys';

    static associations = {
        ship_types: { type: 'belongs_to' as const, key: 'ship_type_id' },
    };

    @field('journey_id') journeyId!: string;
    @field('imo_number') imoNumber!: string;
    @field('ship_name') shipName!: string;
    @field('ship_callsign') shipCallsign!: string;
    @field('name_supervising_officer') nameSupervisingOfficer!: string;
    @field('name_captain') nameCaptain!: string;
    @field('ship_type_id') shipTypeId!: string;
    @date('start_date') startDate!: Date;
    @date('end_date') endDate!: Date | null;
    @field('is_active') isActive!: boolean;
    @readonly @date('created_at') createdAt!: Date;
    @readonly @date('updated_at') updatedAt!: Date;

    @relation('ship_types', 'ship_type_id') shipType!: ShipType;
}