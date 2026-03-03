import {H2, ScrollView, YStack} from "tamagui";
import {colors, globalStyles} from "@/src/constants/style";

function SteeringRecordPage() {
    return(
        <YStack f={1} backgroundColor={colors.white}>
            <ScrollView contentContainerStyle={globalStyles.contentPadded} showsVerticalScrollIndicator={false}>
                <YStack marginVertical="$6" gap="$2" paddingTop="$6">
                    <H2>Steering record: {}</H2>
                </YStack>
            </ScrollView>
        </YStack>

    )
}

export default SteeringRecordPage;