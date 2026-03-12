import Voyage from "@/src/models/voyages/Voyage";
import {VoyageType} from "@/src/models/voyages/VoyageType";
import {View, Text} from "tamagui";
import SaveEntryCard from "@/src/components/cadets/steering-certificates/voyage/SaveEntryCard";
import {History, LayoutList} from "@tamagui/lucide-icons";
import {steeringPageStyle} from "@/src/constants/steering-page.style";
import { withObservables} from "@nozbe/watermelondb/react";
import { Q} from "@nozbe/watermelondb";
import {colors} from "@/src/constants/style";

interface SaveEntriesListBaseProps {
    voyages: Voyage[]
    voyageType: VoyageType
}

function EmptyState() {
    return (
        <View style={steeringPageStyle.empty}>
            <View style={steeringPageStyle.emptyIconCircle}>
                <LayoutList size={32} color={colors.textMuted} />
            </View>
            <Text style={[steeringPageStyle.emptyTitle, {fontSize: 16, fontWeight: '700', marginTop: 12 }]}>
                No entries yet
            </Text>
            <Text style={[steeringPageStyle.emptyBody, { color: colors.textMuted, marginTop: 4 }]}>
                Fill in the form above and save your first steering record to see it here.
            </Text>
        </View>
    );
}


function SavedEntriesListBase({voyages}: SaveEntriesListBaseProps) {
    return (
        <View style={{ gap: 16 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
                paddingHorizontal: 4 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                    <History size={18} color={colors.textSecondary} />
                    <Text style={{ fontSize: 16, fontWeight: '800', color: colors.textPrimary,
                        textTransform: 'uppercase', letterSpacing: 0.5 }}>
                        Recent Entries
                    </Text>
                </View>

                {voyages.length > 0 && (
                    <View style={steeringPageStyle.countBadgePill}>
                        <Text style={steeringPageStyle.countBadgeText}>
                            {voyages.length} {voyages.length === 1 ? 'Record' : 'Records'}
                        </Text>
                    </View>
                )}
            </View>

            <View style={{ gap: 12 }}>
                {voyages.length === 0 ? (
                    <EmptyState />
                ) : (
                    voyages.map((v, i) => (
                        <SaveEntryCard key={v.id} voyage={v} index={i} />
                    ))
                )}
            </View>
        </View>
    );

}


const SavedEntriesList = withObservables(
    ['voyageType'],
    ({ database, voyageType }: { database: any, voyageType: VoyageType }) => ({
        voyages: database.get('voyage').query(
            Q.and(
                Q.where('voyage_type', voyageType),
                Q.where('status', 'completed')
            ),
            Q.sortBy('starting_time', Q.desc)
        ).observe()})
)(SavedEntriesListBase);


export default SavedEntriesList;


