import Voyage from "@/src/models/voyages/Voyage";
import {VoyageType} from "@/src/models/voyages/VoyageType";
import {ScrollView, View} from "tamagui";
import {useCallback, useRef} from "react";
import {SafeAreaView} from "react-native-safe-area-context";
import {KeyboardAvoidingView, Platform} from "react-native";
import {formatHours} from "@/src/utils/voyage";
import SteeringEntryForm from "@/src/components/cadets/steering-certificates/voyage/form/SteeringEntryForm";
import SavedEntriesList from "@/src/components/cadets/steering-certificates/voyage/SaveEntriesListBase";
import {colors} from "@/src/constants/style";

interface SteeringRecordPageInnerProps {
    voyages: Voyage[],
    voyageType: VoyageType,
    onBack?: () => void
}
function SteeringRecordPageInner({voyages, voyageType}: SteeringRecordPageInnerProps) {

    const scrollRef = useRef<ScrollView>(null);
    const totalHours = voyages.reduce((acc, v) =>
        acc + v.durationInHours, 0);

    const handleSaved = useCallback(() => {
        setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 300);
    }, []);

    return (
        <SafeAreaView style={{flex: 1, backgroundColor: colors.surface}}>
            <KeyboardAvoidingView
                style={{flex: 1}}
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
                keyboardVerticalOffset={80}
            >
                <SteeringRecordHeader
                    voyageType={voyageType}
                    entryCount={voyages.length}
                    totalHours={formatHours(totalHours)}
                    onBack={onBack}
                />

                <ScrollView
                    ref={scrollRef}
                    style={{flex: 1}}
                    contentContainerStyle={s.content}
                    keyboardShouldPersistTaps="handled"
                    showsVerticalScrollIndicator={false}
                >
                    <SteeringEntryForm
                        voyageType={voyageType}
                        onSaved={handleSaved}
                    />

                    <View style={{height: 1}} />

                    <SavedEntriesList voyageType={voyageType} />

                    <View style={{ height: 48 }} />
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );

}

export default SteeringRecordPageInner;