import Voyage from "@/src/models/voyages/Voyage";
import {useVoyageActions} from "@/src/hooks/cadets/useVoyage";
import {useState} from "react";
import {Alert, LayoutAnimation, TouchableOpacity} from "react-native";
import {View, Text} from "tamagui";
import {colors} from "@/src/constants/style";
import {formatHours} from "@/src/utils/voyage";
import {Calendar, Clock} from "@tamagui/lucide-icons";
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

    const confirmDelete = () => {
        Alert.alert('Delete entry', 'Remove this record permanently?', [
            {text: 'Cancel', style: 'cancel'},
            {
                text: 'Delete', style: 'destructive', onPress: async () => {

                    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
                    deleteVoyage(voyage);

                }
            }
        ])
        const toggle = () => {
            LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
            setExpanded(e => !e);
        }
        return (
            <View style={steeringPageStyle.card}>
                <View style={steeringPageStyle.stripe}>
                    <Text style={steeringPageStyle.stripeNum}>
                        {String(index + 1).padStart(2, '0')}
                    </Text>
                </View>

                <TouchableOpacity style={steeringPageStyle.body} onPress={toggle}
                                  activeOpacity={0.85}
                                  accessibilityRole="button"
                                  accessibilityLabel={`Entry ${index + 1}, ${voyage.routeLabel}`}>
                    <View style={steeringPageStyle.topRow}>
                        <Text style={steeringPageStyle.route}>
                            {voyage.routeLabel}
                        </Text>
                        <Text style={steeringPageStyle.hours}>
                            {formatHours(voyage.durationInHours)}
                        </Text>
                    </View>

                    <View style={steeringPageStyle.metaRow}>
                        <Calendar color={colors.primary} size={28} />
                        <Text style={steeringPageStyle.meta}>{dateStr}</Text>
                        <Text>-</Text>
                        <Clock color={colors.primary} size={10} />
                        <Text style={steeringPageStyle.meta}>{fromStr} - {tillStr}</Text>
                    </View>

                    {expanded && (
                        <View style={steeringPageStyle.expanded}>
                            {voyage.remarks ? (
                                <View style={steeringPageStyle.remarksBox}>
                                    <Text style={steeringPageStyle.remarksLabel}>
                                        Remarks
                                    </Text>
                                    <Text style={steeringPageStyle.remarksText}>
                                        {voyage.remarks}
                                    </Text>
                                </View>
                            ) : (
                                <Text style={steeringPageStyle.noRemarks}>
                                    No remarks
                                </Text>
                            )}
                            <TouchableOpacity style={steeringPageStyle.deleteBtn} onPress={confirmDelete} accessibilityRole="button"
                                              accessibilityLabel="Delete this entry">
                                <Text style={steeringPageStyle.deleteBtnText}>
                                    Delete entry
                                </Text>
                            </TouchableOpacity>
                        </View>
                    )}
                </TouchableOpacity>
                <TouchableOpacity style={steeringPageStyle.chevronBtn} onPress={toggle}
                                  hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
                    <Text style={steeringPageStyle.chevron}>
                        {expanded ? '▲' : '▼'}
                    </Text>
                </TouchableOpacity>
            </View>
        )
    }
}


export default SaveEntryCard;