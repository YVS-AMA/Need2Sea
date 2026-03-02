import {H2, ScrollView, YStack, Text, XStack, Separator} from "tamagui";
import {colors, globalStyles} from "@/src/constants/style";
import CertificateCard from "@/src/components/cadets/steering-certificates/CertificateCard";
import {Anchor, Eye, Moon, Sun} from "@tamagui/lucide-icons";

function SteeringCertificatesPage() {
    return(
        <YStack f={1} backgroundColor={colors.white}>
            <ScrollView contentContainerStyle={globalStyles.contentPadded} showsVerticalScrollIndicator={false}>
                <YStack marginVertical="$6" gap="$2" paddingTop="$6" >
                    <H2 color={colors.textPrimary} fontWeight="795">
                        Steering Certificates
                    </H2>
                    <Text color={colors.textSecondary}>
                        Track the progress of your steering certificates.
                    </Text>
                </YStack>

                <XStack alignItems="center" gap="$3" marginVertical="$6">
                    <Separator borderColor={colors.border} f={1}/>
                    <Text color={colors.textMuted} fontSize={12} letterSpacing={1.4} fontWeight="500">
                        CERTIFICATE CATEGORIES
                    </Text>
                    <Separator borderColor={colors.border} f={1}/>
                </XStack>


                {/* TO DO: MAKE IT STATIC FOR ALL OF THE TASKS*/}
                <YStack gap="$1">
                    <CertificateCard title="Steering by compass, by day"
                                     hours={12} // should be {tasks.hours} something something
                                     Icon={Sun}
                                     onPress={() => {}} // the function to redirect
                    />
                    <CertificateCard title="Steering by compass, by night"
                                     hours={8} // should be {tasks.hours} something something
                                     Icon={Moon}
                                     onPress={() => {}} // the function to redirect
                    />
                    <CertificateCard title="Steering by sight"
                                     hours={12} // should be {tasks.hours} something something
                                     Icon={Eye}
                                     onPress={() => {}} // the function to redirect
                    />
                    <CertificateCard title="Entering and Leaving port"
                                     hours={4} // should be {tasks.hours} something something
                                     Icon={Anchor}
                                     onPress={() => {}} // the function to redirect
                    />
                </YStack>


            </ScrollView>
        </YStack>
    )
}

export default SteeringCertificatesPage;