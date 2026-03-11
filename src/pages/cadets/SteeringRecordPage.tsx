import {VoyageType} from "@/src/models/voyages/VoyageType";
import {DatabaseProvider, withObservables} from "@nozbe/watermelondb/react";
import Voyage from "@/src/models/voyages/Voyage";
import {Collection, Q} from "@nozbe/watermelondb";
import SteeringRecordPageInner from "@/src/components/cadets/steering-certificates/voyage/SteeringRecordPageInner";
import {Observable, of} from "rxjs";


interface ObservedInputProps {
    database: { get: (table: string) => Collection<Voyage> } | null;
    voyageType: VoyageType;
    onBack?:    () => void;
}



const SteeringRecordPageObserved = withObservables(
    ['database', 'voyageType'],
    ({ database, voyageType }: ObservedInputProps) => {
        if (!database) {
            return { voyages: of([]) as Observable<Voyage[]> };
        }
        return {
            database: of(database),
            voyages: database.get('voyage')
                .query(Q.and(
                    Q.where('voyage_type', voyageType),
                        Q.where('status', 'completed'),
                    ),
                )
                .observe(),
        }
    }
)(SteeringRecordPageInner);


interface SteeringRecordPageProps {
    database: any;
    voyageType: VoyageType;
    onBack?: () => void;
}


function SteeringRecordPage({database, voyageType = VoyageType.day, onBack}: SteeringRecordPageProps) {
    if (!database) return null;
    return (
        <DatabaseProvider database={database}>
            <SteeringRecordPageObserved database={database} voyageType={voyageType} onBack={onBack}/>
        </DatabaseProvider>
    );
}

export default SteeringRecordPage;