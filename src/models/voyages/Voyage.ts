import {Model} from "@nozbe/watermelondb";
import { field} from "@nozbe/watermelondb/decorators";
import {VoyageType} from "@/src/models/voyages/VoyageType";


export default class Voyage extends Model {
    static table = 'voyage'

    @field('voyage_id') voyage!: string
    @field('voyage_type') voyageType!: VoyageType
    @field('starting_time') startTime!: number
    @field('ending_time') endTime!: number
    @field('start_location') startLocation!: string
    @field('start_country') startCountry!: string
    @field('end_location') endLocation!: string
    @field('end_country')  endCountry!: string
    @field('remarks') remarks!: string
    @field('status') status!: 'new' | 'completed'


    get durationInHours(): number {
        if (!this.endTime || !this.startTime) return 0;
        const diffMs = this.endTime - this.startTime;
        return Math.max(0, diffMs / (1000 * 60 * 60));
    }

    get startDate(): Date {
        return new Date(this.startTime);
    }

    get endDate(): Date {
        return new Date(this.endTime);
    }

    get routeLabel(): string {
        const from = [this.startLocation, this.startCountry].filter(Boolean).join(', ');
        const to   = [this.endLocation, this.endCountry].filter(Boolean).join(', ');
        return `${from} → ${to}`;
    }

}


export interface NewVoyageInput {
    voyageType: VoyageType;
    startLocation: string;
    startCountry: string;
    endLocation: string;
    endCountry: string;
    startTime: Date;
    endTime: Date;
    remarks?: string;
}