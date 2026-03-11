import {H2, ScrollView, YStack, Text, XStack, Separator} from "tamagui";
import {colors, globalStyles} from "@/src/constants/style";
import CertificateCard from "@/src/components/cadets/steering-certificates/CertificateCard";
import {Anchor, Eye, Moon, Sun} from "@tamagui/lucide-icons";
import GeneralProgressCard from "@/src/components/cadets/steering-certificates/GeneralProgress";
import {RootStackParamList} from "@/src/navigation/MainStack";
import {NativeStackScreenProps} from "@react-navigation/native-stack";
import {VoyageType} from "@/src/models/voyages/VoyageType";


type Props = NativeStackScreenProps<RootStackParamList, "SteeringCertificates">;

function SteeringCertificatesPage({route, navigation}: Props ) {
    const { allSteeringTasks = [], allAttempts = [] } = route.params || {};
    const getHoursForCategory = (category: string) => {
        const categoryTaskIds = new Set(allSteeringTasks.filter(t => t.category === category).map(t => t.id)
        );

        const totalMs = allAttempts.filter(attempt => categoryTaskIds.has(attempt.taskId))
            .reduce((sum, attempt) => {
                const duration = attempt.completedAt.getTime() - attempt.createdAt.getTime();
                return sum + (duration > 0 ? duration : 0);
            }, 0);

        return parseFloat((totalMs / (1000 * 60 * 60)).toFixed(1));
    }

    const goToRecord = (voyageType: VoyageType) =>
        navigation.navigate('SteeringRecord', { voyageType });

    return(
        <YStack f={1} backgroundColor={colors.white}>
            <ScrollView contentContainerStyle={globalStyles.contentPadded} showsVerticalScrollIndicator={false}>

                <YStack marginVertical="$6" gap="$2" >
                    <H2 color={colors.textPrimary} fontWeight="795">
                        Steering Certificates
                    </H2>
                    <GeneralProgressCard completedTasksList={allSteeringTasks} totalTasks={allSteeringTasks.length}
                                         onPress={() => {}}/>
                </YStack>

                <XStack alignItems="center" gap="$3" marginVertical="$6">
                    <Separator borderColor={colors.border} f={1}/>
                    <Text color={colors.textMuted} fontSize={13} letterSpacing={1.4} fontWeight="600">
                        CERTIFICATE CATEGORIES
                    </Text>
                    <Separator borderColor={colors.border} f={1}/>
                </XStack>


                <YStack gap="$1">
                    <CertificateCard title="Steering by Compass, by Day"
                                     hours={getHoursForCategory('compass_day')}
                                     Icon={Sun}
                                     onPress={() => goToRecord(VoyageType.day)}
                    />
                    <CertificateCard title="Steering by Compass, by Night"
                                     hours={getHoursForCategory('compass_night')}
                                     Icon={Moon}
                                     onPress={() => goToRecord(VoyageType.night)}
                    />
                    <CertificateCard title="Steering by Sight (No Compass)"
                                     hours={getHoursForCategory('sight')}
                                     Icon={Eye}
                                     onPress={() => goToRecord(VoyageType.sight)}
                    />
                    <CertificateCard title="Entering and Leaving port"
                                     hours={getHoursForCategory('port')}
                                     Icon={Anchor}
                                     onPress={() => goToRecord(VoyageType.port)}
                    />
                </YStack>


            </ScrollView>
        </YStack>
    )
}

export default SteeringCertificatesPage;