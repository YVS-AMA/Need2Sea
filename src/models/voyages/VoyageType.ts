export enum VoyageType {
    day = 'Steering by compass, day',
    night = 'Steering by compass, night',
    sight = 'Steering by sight (no compass)',
    port = 'Entering & Leaving Port',
}

export const VOYAGE_TYPE_LABELS: Record<VoyageType, string> = {
    [VoyageType.day]:   'Steering by Compass, by Day',
    [VoyageType.night]: 'Steering by Compass, by Night',
    [VoyageType.sight]: 'Steering by Sight (No Compass)',
    [VoyageType.port]:  'Entering & Leaving Port',
};

export const VOYAGE_TYPE_SHORT: Record<VoyageType, string> = {
    [VoyageType.day]:   'Compass · Day',
    [VoyageType.night]: 'Compass · Night',
    [VoyageType.sight]: 'By Sight',
    [VoyageType.port]:  'Port',
};
