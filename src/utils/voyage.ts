import Voyage from "@/src/models/voyages/Voyage";
import {VoyageType} from "@/src/models/voyages/VoyageType";

export function sumHoursForType(voyages: Voyage[], type: VoyageType): number {
    return voyages.filter(v => v.voyageType === type)
        .reduce((acc, v) => acc + v.durationInHours, 0);
}

export function formatHours(h: number): string {
    const hrs  = Math.floor(h);
    const mins = Math.round((h - hrs) * 60);
    if (hrs === 0 && mins === 0) return '0h';
    if (mins === 0) return `${hrs}h`;
    return `${hrs}h ${mins}m`;
}