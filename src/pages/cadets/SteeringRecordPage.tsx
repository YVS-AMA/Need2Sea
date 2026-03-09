import {VoyageType} from "@/src/models/voyages/VoyageType";
import {DatabaseProvider, withObservables} from "@nozbe/watermelondb/react";
import Voyage from "@/src/models/voyages/Voyage";
import {Q} from "@nozbe/watermelondb";
import SteeringRecordPageInner from "@/src/components/cadets/steering-certificates/voyage/SteeringRecordPageInner";

interface SteeringRecordPageProps {
    database: any,
    voyageType?: VoyageType,
    onBack?: () => void,
}

const SteeringRecordPageObserved = withObservables(
    ['voyageType'],
    ({ database, voyageType }: any) => ({
        voyages: database.get<Voyage>('voyage').query(
                Q.and(
                    Q.where('voyage_type', voyageType),
                    Q.where('status', 'completed'),
                ),
            )
            .observe(),
    }),
)(SteeringRecordPageInner);


function SteeringRecordPage({database, voyageType, onBack}: SteeringRecordPageProps) {
    return(
        <DatabaseProvider database={database}>
            <SteeringRecordPageObserved voyageType={voyageType} onBack={onBack}/>
        </DatabaseProvider>

    )
}

export default SteeringRecordPage;