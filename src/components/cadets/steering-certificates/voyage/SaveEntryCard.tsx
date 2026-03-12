import Voyage from "@/src/models/voyages/Voyage";
import {useVoyageActions} from "@/src/hooks/cadets/useVoyage";
import {useState} from "react";
import {Alert, LayoutAnimation} from "react-native";
import {View, Text, XStack, YStack} from "tamagui";
import {formatHours} from "@/src/utils/voyage";
import {ChevronDown, ChevronUp, Trash2} from "@tamagui/lucide-icons";
import {steeringPageStyle} from "@/src/constants/steering-page.style";

interface SaveEntryCardProps {
    voyage: Voyage
    index: number
}

function SaveEntryCard({voyage, index}: SaveEntryCardProps) {
    const {deleteVoyage} = useVoyageActions();
    const [expanded, setExpanded] = useState(false);

    const dateStr = voyage.startDate.toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
    })
    const fromStr = voyage.startDate.toLocaleTimeString('en-GB', {
        hour: '2-digit', minute: '2-digit'
    })
    const tillStr = voyage.endDate.toLocaleTimeString('en-GB', {
        hour: '2-digit', minute: '2-digit'
    })

    const toggle = () => {
        LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
        setExpanded(e => !e);
    }

    const confirmDelete = () => {
        Alert.alert('Delete entry', 'Remove this record permanently?', [
            {text: 'Cancel', style: 'cancel'},
            {
                text: 'Delete',
                style: 'destructive',
                onPress: () => {
                    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
                    deleteVoyage(voyage);
                },
            },
        ])
    }
    return (
        <View style={steeringPageStyle.card} onPress={toggle}>
            <View style={steeringPageStyle.stripe}>
                <Text style={steeringPageStyle.stripeNum}>{String(index + 1).padStart(2, '0')}</Text>
            </View>

            <YStack flex={1} padding="$2" gap="$1" onPress={toggle}>

                <XStack justifyContent="space-between" alignItems="flex-start">
                    <Text style={steeringPageStyle.route} numberOfLines={1} flex={1}>
                        {voyage.routeLabel}
                    </Text>
                    <Text style={steeringPageStyle.hours}>
                        {formatHours(voyage.durationInHours)}
                    </Text>
                </XStack>

                <XStack alignItems="center" gap="$1">
                    <Text style={steeringPageStyle.meta}>{dateStr}</Text>
                    <Text style={steeringPageStyle.metaSep}>·</Text>
                    <Text style={steeringPageStyle.meta}>{fromStr} – {tillStr}</Text>
                </XStack>

                {expanded && (
                    <YStack marginTop="$2" gap="$2">
                        {voyage.remarks ? (
                            <YStack style={steeringPageStyle.remarksBox}>
                                <Text style={steeringPageStyle.remarksLabel}>Remarks</Text>
                                <Text style={steeringPageStyle.remarksText}>{voyage.remarks}</Text>
                            </YStack>
                        ) : (
                            <Text style={steeringPageStyle.noRemarks}>No remarks recorded.</Text>
                        )}

                        <XStack
                            style={steeringPageStyle.deleteBtn}
                            onPress={confirmDelete}
                            alignItems="center"
                            justifyContent="center"
                            gap="$2"
                        >
                            <Trash2 size={14} color="red"/>
                            <Text style={steeringPageStyle.deleteBtnText}>Delete entry</Text>
                        </XStack>
                    </YStack>
                )}
            </YStack>

            <View style={steeringPageStyle.chevronBtn} onPress={toggle}>
                {expanded
                    ? <ChevronUp size={14} color="#8FA8C0"/>
                    : <ChevronDown size={14} color="#8FA8C0"/>
                }
            </View>

        </View>
    );
}


export default SaveEntryCard;