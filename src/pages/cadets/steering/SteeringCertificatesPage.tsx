import {ScrollView, YStack, Text, XStack, Separator, View, SizableText} from "tamagui";
import {colors} from "@/src/constants/style";
import CertificateCard from "@/src/components/cadets/steering-certificates/CertificateCard";
import {Anchor, Eye, Moon, Sun} from "@tamagui/lucide-icons";
import GeneralProgressCard from "@/src/components/cadets/steering-certificates/GeneralProgress";
import {NativeStackScreenProps} from "@react-navigation/native-stack";
import {VoyageType} from "@/src/models/voyages/VoyageType";
import Voyage from "@/src/models/voyages/Voyage";
import { withDatabase, withObservables } from "@nozbe/watermelondb/react";
import { Database } from "@nozbe/watermelondb";
import {Q} from "@nozbe/watermelondb";
import {CadetMainStackParamList} from "@/src/navigation/CadetMainStack";
import useSteeringCertificateTasks from "@/src/hooks/cadets/use-steering-certificate-tasks";


interface ObservableProps {
    database: Database;
    voyages: Voyage[];
}
type Props = NativeStackScreenProps<CadetMainStackParamList, "SteeringCertificates"> & ObservableProps;

function SteeringCertificatesPageBase({voyages, navigation}: Props ) {
    const steeringCertificateTasks = useSteeringCertificateTasks() || [];

    const getHoursForType = (type: VoyageType) => {
        const hours = voyages
            .filter((v) => v.voyageType === type)
            .reduce((sum, v) => sum + v.durationInHours, 0);
        return hours.toFixed(1);
    };

    const totalHours = voyages.reduce((acc, v) =>
        acc + v.durationInHours, 0).toFixed(1);

    const goToRecord = (voyageType: VoyageType) =>
        navigation.navigate('SteeringRecord', { voyageType });


    return(
        <YStack f={1} backgroundColor={colors.white}>
            <ScrollView contentContainerStyle={{paddingHorizontal: 20, paddingBottom: 120 }}
                        showsVerticalScrollIndicator={false}>
                <YStack mt="$6" mb="$4" gap="$3">
                    <SizableText size="$9" fontWeight="bold" color={colors.primary}>
                        Steering Certificates
                    </SizableText>
                    <GeneralProgressCard
                        tasks={steeringCertificateTasks}
                        onPress={() => navigation.navigate("SteeringCertificatesTasks")}
                    />
                    <View ai="center" jc="center" p="$2" br="$4" bg={colors.background}>
                        <Text color={colors.primary} fontSize={12} fontWeight="700" ls={1}>
                            TOTAL LOGGED: {totalHours} HRS
                        </Text>
                    </View>
                </YStack>

                <XStack alignItems="center" gap="$3" marginVertical="$6">
                    <Separator borderColor={colors.border} f={1} />
                    <Text color={colors.textMuted} fontSize={10} ls={1.6} fontWeight="800">
                        CERTIFICATE CATEGORIES
                    </Text>
                    <Separator borderColor={colors.border} f={1} />
                </XStack>


                <YStack gap="$3">
                    <CertificateCard title="Steering by Compass, by Day"
                                     hours={getHoursForType(VoyageType.day)}
                                     Icon={Sun}
                                     onPress={() => goToRecord(VoyageType.day)}
                    />
                    <CertificateCard title="Steering by Compass, by Night"
                                     hours={getHoursForType(VoyageType.night)}
                                     Icon={Moon}
                                     onPress={() => goToRecord(VoyageType.night)}
                    />
                    <CertificateCard title="Steering by Sight (No Compass)"
                                     hours={getHoursForType(VoyageType.sight)}
                                     Icon={Eye} onPress={() => goToRecord(VoyageType.sight)}
                    />
                    <CertificateCard title="Entering and Leaving Port"
                                     hours={getHoursForType(VoyageType.port)}
                                     Icon={Anchor}
                                     onPress={() => goToRecord(VoyageType.port)}
                    />
                </YStack>


            </ScrollView>
        </YStack>
    )
}

const EnhanceWithObservables = withObservables(['database'], ({ database }: ObservableProps) => ({
    voyages: database.get<Voyage>('voyage').query(
        Q.where('status', 'completed')
    ).observe()
}));

const EnhancedComponent = EnhanceWithObservables(SteeringCertificatesPageBase);
const SteeringCertificatesPage = withDatabase(EnhancedComponent);
export default SteeringCertificatesPage;