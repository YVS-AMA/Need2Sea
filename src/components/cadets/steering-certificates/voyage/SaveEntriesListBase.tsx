import Voyage from "@/src/models/voyages/Voyage";
import {VoyageType} from "@/src/models/voyages/VoyageType";
import {View, Text, H3} from "tamagui";
import SaveEntryCard from "@/src/components/cadets/steering-certificates/voyage/SaveEntryCard";
import {Clock} from "@tamagui/lucide-icons";
import {steeringPageStyle} from "@/src/constants/steering-page.style";
import {withObservables} from "@nozbe/watermelondb/react";
import {Q} from "@nozbe/watermelondb";

interface SaveEntriesListBaseProps {
    voyages: Voyage[]
    voyageType: VoyageType
}

function EmptyState() {
    return (
        <View style={steeringPageStyle.empty}>
            <Clock/>
            <Text style={steeringPageStyle.emptyTitle}>
                No entries yet
            </Text>
            <Text style={steeringPageStyle.emptyBody}>
                Fill in the form and save the record to log your first steering entry.
            </Text>
        </View>
    )
}

function SaveEntriesListBase({voyages}: SaveEntriesListBaseProps) {
    return (
        <View style={steeringPageStyle.wrapper}>
            <View style={steeringPageStyle.header}>
                <H3>
                    Saved Entries
                </H3>
                {voyages.length > 0 && (
                    <View style={steeringPageStyle.countBadge}>
                        <Text style={steeringPageStyle.countText}>
                            {voyages.length}
                        </Text>
                    </View>
                )}
            </View>

            {voyages.length === 0
                ? <EmptyState />
                : voyages.map(
                    (v, i) => <SaveEntryCard key={v.id} voyage={v} index={i} />)
            }
        </View>
    );

}
const SavedEntriesList = withObservables(
    ['voyageType'],
    ({ database, voyageType }: any) => ({
        voyages: database.get<Voyage>('voyage')
            .query(Q.and(Q.where('voyage_type', voyageType), Q.where('status', 'completed')),
                Q.sortBy('starting_time', Q.desc)).observe(),
    })
)(SaveEntriesListBase);

export default SavedEntriesList;


