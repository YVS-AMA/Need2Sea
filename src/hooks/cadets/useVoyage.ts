import {useDatabase} from "@nozbe/watermelondb/hooks";
import {useCallback} from "react";
import Voyage, {NewVoyageInput} from "@/src/models/voyages/Voyage";
import {withObservables} from "@nozbe/watermelondb/react";
import {VoyageType} from "@/src/models/voyages/VoyageType";
import {Q} from "@nozbe/watermelondb";


export function useVoyageActions() {
    const database = useDatabase();

    const addVoyage = useCallback(
        async (input: NewVoyageInput): Promise<Voyage> => {
            return database.write(async () => {
                return database.get<Voyage>('voyage').create(voyage => {
                    voyage.voyage   = `VOY-${Date.now()}`;
                    voyage.voyageType  = input.voyageType;
                    voyage.startLocation  = input.startLocation;
                    voyage.startCountry  = input.startCountry ?? '';
                    voyage.endLocation = input.endLocation;
                    voyage.endCountry = input.endCountry ?? '';
                    voyage.startTime  = input.startTime.getTime() as any;
                    voyage.endTime = input.endTime.getTime() as any;
                    voyage.remarks = input.remarks ?? '';
                    voyage.status  = 'completed';
                });
            });
        },
        [database],
    );

    const deleteVoyage = useCallback(
        async (voyage: Voyage): Promise<void> => {
            await database.write(async () => voyage.destroyPermanently());
        },
        [database],
    );
    return { addVoyage, deleteVoyage };
}

export const withVoyagesByType = (voyageType: VoyageType) =>
    withObservables([], ({ database }: any) => ({
        voyages: database.get<Voyage>('voyage').query(
            Q.and(Q.where('voyage_type', voyageType), Q.where('status', 'completed')))
            .observe(),
    }));

export const withAllVoyages = withObservables([], ({ database }: any) => ({
    allVoyages: database.get<Voyage>('voyage').query(Q.where('status', 'completed')).observe()
}));

