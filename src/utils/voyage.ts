import Voyage from "@/src/models/voyages/Voyage";
import {VoyageType} from "@/src/models/voyages/VoyageType";

export function sumHoursForType(voyages: Voyage[], type: VoyageType): number {
    return voyages.filter(v => v.voyageType === type)
        .reduce((acc, v) => acc + v.durationInHours, 0);
}

export function formatHours(h: number): string {
    // Round to whole minutes first, so 1.999 h shows as "2h", not "1h 60m".
    const totalMinutes = Math.round(Math.max(0, h) * 60);
    const hrs  = Math.floor(totalMinutes / 60);
    const mins = totalMinutes % 60;
    if (hrs === 0 && mins === 0) return '0h';
    if (mins === 0) return `${hrs}h`;
    return `${hrs}h ${mins}m`;
}