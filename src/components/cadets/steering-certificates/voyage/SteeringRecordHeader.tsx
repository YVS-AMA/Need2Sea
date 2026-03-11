import {VOYAGE_TYPE_LABELS, VoyageType} from "@/src/models/voyages/VoyageType";
import {View, Text} from "tamagui";
import {TouchableOpacity} from "react-native";
import {Anchor, ChevronLeft, Eye, Moon, Sun} from "@tamagui/lucide-icons";
import {colors} from "@/src/constants/style";
import {steeringPageStyle} from "@/src/constants/steering-page.style";
import {ReactElement} from "react";

interface SteeringRecordHeaderProps {
    voyageType: VoyageType,
    entryCount: number,
    totalHours: string,
    onBack?: () => void
}

const TYPE_ICON: Record<VoyageType, ReactElement> = {
    [VoyageType.day]: <Sun size={24} color={colors.white} />,
    [VoyageType.night]: <Moon size={24} color={colors.white} />,
    [VoyageType.port]:  <Anchor size={24} color={colors.white} />,
    [VoyageType.sight]: <Eye size={24} color={colors.white} />,
};
function SteeringRecordHeader({voyageType, entryCount, totalHours, onBack}: SteeringRecordHeaderProps) {

    return (
        <View style={steeringPageStyle.wrapperHeader}>
            {onBack && (
                <TouchableOpacity style={steeringPageStyle.backButton} onPress={onBack}>
                    <ChevronLeft size={24} color={colors.white} />
                </TouchableOpacity>
            )}
            <View style={steeringPageStyle.headerMainRow}>
                <View style={steeringPageStyle.titleGroup}>
                    <Text style={steeringPageStyle.headerCategory}>
                            Vessel Logs
                    </Text>
                    <Text style={steeringPageStyle.headerTitle}>
                        {VOYAGE_TYPE_LABELS[voyageType]}
                    </Text>
                </View>
                <View style={{ padding: 10, backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 12 }}>
                    {TYPE_ICON[voyageType]}
                </View>
            </View>
            <View style={steeringPageStyle.statsRow}>
                <View style={steeringPageStyle.stat}>
                    <Text style={steeringPageStyle.statValue}>
                        {entryCount}
                    </Text>
                    <Text style={steeringPageStyle.statLabel}>
                        Entries
                    </Text>
                </View>
                <View style={steeringPageStyle.statDivider} />
                <View style={steeringPageStyle.stat}>
                    <Text style={steeringPageStyle.statValue}>
                        {totalHours}
                    </Text>
                    <Text style={steeringPageStyle.statLabel}>
                        Total Hours
                    </Text>
                </View>
                <View style={steeringPageStyle.statDivider} />
                <View style={steeringPageStyle.stat}>
                    <View style={{flexDirection: 'row', alignItems: 'center', gap: 4}}>
                        <View style={{width: 6, height: 6, borderRadius: 3, backgroundColor: '#4ADE80'}} />
                        <Text style={steeringPageStyle.statValue}>
                            Live
                        </Text>
                    </View>
                    <Text style={steeringPageStyle.statLabel}>
                        Status
                    </Text>
                </View>
            </View>
        </View>
    )


}

export default SteeringRecordHeader;