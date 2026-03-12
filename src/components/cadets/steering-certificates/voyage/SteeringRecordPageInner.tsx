import Voyage from "@/src/models/voyages/Voyage";
import {VoyageType} from "@/src/models/voyages/VoyageType";
import {ScrollView, View, Text} from "tamagui";
import {useRef} from "react";
import {SafeAreaView} from "react-native-safe-area-context";
import {KeyboardAvoidingView, Platform} from "react-native";
import {formatHours} from "@/src/utils/voyage";
import SteeringEntryForm from "@/src/components/cadets/steering-certificates/voyage/form/SteeringEntryForm";
import SavedEntriesList from "@/src/components/cadets/steering-certificates/voyage/SaveEntriesListBase";
import {colors} from "@/src/constants/style";
import SteeringRecordHeader from "@/src/components/cadets/steering-certificates/voyage/SteeringRecordHeader";
import {steeringPageStyle} from "@/src/constants/steering-page.style";

interface SteeringRecordPageInnerProps {
    database: any,
    voyages: Voyage[],
    voyageType: VoyageType,
    onBack?: () => void
}
function SteeringRecordPageInner({database, voyages, voyageType, onBack}: SteeringRecordPageInnerProps) {

    const scrollRef = useRef<ScrollView>(null);
    const totalHours = voyages.reduce((acc, v) =>
        acc + v.durationInHours, 0);


    return (
        <View style={steeringPageStyle.container}>
            <SafeAreaView edges={['top']} style={{backgroundColor: colors.primary}} />
            <KeyboardAvoidingView style={{flex: 1}} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                                  keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
            >
                <SteeringRecordHeader voyageType={voyageType} entryCount={voyages.length}
                                      totalHours={formatHours(totalHours)} onBack={onBack}
                />
                <ScrollView ref={scrollRef}
                            contentContainerStyle={steeringPageStyle.scrollContent} keyboardShouldPersistTaps="handled"
                            showsVerticalScrollIndicator={false}
                >
                    <View style={steeringPageStyle.card}>
                        <SteeringEntryForm voyageType={voyageType}
                                           onSaved={() => scrollRef.current?.
                                           scrollToEnd({ animated: true })}
                        />
                    </View>
                    <Text style={{fontSize: 18, fontWeight: '700', color: colors.textPrimary, marginTop: 10}}>
                        Recent Entries
                    </Text>
                    <SavedEntriesList database={database} voyageType={voyageType} />

                    <View style={{ height: 60 }} />

                    </ScrollView>
                </KeyboardAvoidingView>
        </View>
    );

}

export default SteeringRecordPageInner;