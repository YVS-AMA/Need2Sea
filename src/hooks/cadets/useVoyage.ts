import {useDatabase} from "@nozbe/watermelondb/hooks";
import {useCallback} from "react";
import Voyage, {NewVoyageInput} from "@/src/models/voyages/Voyage";


export function useVoyageActions() {
    const database = useDatabase();

    const addVoyage = useCallback(
        async (input: NewVoyageInput): Promise<void> => {
            await database.write(async () => {
                const collection = database.get('voyage') as import('@nozbe/watermelondb').Collection<Voyage>;
                await collection.create(record => {
                    record.voyage = `VOY-${Date.now()}`;
                    record.voyageType = input.voyageType;
                    record.startLocation = input.startLocation;
                    record.startCountry  = input.startCountry;
                    record.endLocation = input.endLocation;
                    record.endCountry = input.endCountry;
                    (record as any).startTime = input.startTime.getTime();
                    (record as any).endTime = input.endTime.getTime();
                    record.remarks = input.remarks ?? '';
                    record.status = 'completed';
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

// export const withVoyagesByType = (voyageType: VoyageType) =>
//     withObservables([], ({ database }: any) => ({
//         voyages: database.get<Voyage>('voyage').query(
//             Q.and(Q.where('voyage_type', voyageType), Q.where('status', 'completed')))
//             .observe(),
//     }));
//
// export const withAllVoyages = withObservables([], ({ database }: any) => ({
//     allVoyages: database.get<Voyage>('voyage').query(Q.where('status', 'completed')).observe()
// }));

