import { useMemo } from "react";
import { Theme } from "@tamagui/web";
import {SizableText, XStack, YStack, Text, ScrollView, Button} from "tamagui";
import { colors } from "@/src/constants/style";
import {ChevronLeft, Search} from "@tamagui/lucide-icons";
import getStatusConfig from "@/src/utils/tasks-status";
import { TaskAttemptStatus } from "@/src/models/TaskAttemptStatus";
import LoadingPage from "@/src/pages/LoadingPage";
import { CadetMainStackParamList } from "@/src/navigation/CadetMainStack";
import SteeringCertificateTaskCard from "@/src/components/cadets/steering-certificates/SteeringCertificateTaskCard";
import {NativeStackNavigationProp} from "@react-navigation/native-stack";
import {useNavigation} from "@react-navigation/native";
import useSteeringCertificateTasks from "@/src/hooks/cadets/use-steering-certificate-tasks";
import {TaskWithCompetencyAndStatus} from "@/src/models/TaskWithCompetencyAndStatus";


function SteeringCertificatesTasksPage() {
    const items = useSteeringCertificateTasks();
    const navigation = useNavigation<NativeStackNavigationProp<CadetMainStackParamList>>();

    if (!items) {
        return <LoadingPage />;
    }

    const sortedItems = useMemo(() =>
        [...items].sort((a, b) =>
            getStatusConfig(a.status).priority - getStatusConfig(b.status).priority
        ), [items]);

    const inProgressCount = items.filter(i => i.status === TaskAttemptStatus.incomplete).length;

    const handlePressTask = (item: TaskWithCompetencyAndStatus) => {
        navigation.navigate('TaskDetails', { taskId: item.task.id });
    };

    return (
        <Theme name="light">
            <YStack flex={1} backgroundColor={colors.background}>
                <YStack
                    backgroundColor={colors.white}
                    paddingTop="$6"
                    paddingBottom="$4"
                    paddingHorizontal="$4"
                    borderBottomColor={colors.border}
                    borderBottomWidth={1}
                    shadowColor="rgba(0,0,0,0.04)"
                    shadowRadius={8}
                    shadowOffset={{ width: 0, height: 2 }}
                    marginTop={"$5"}
                >
                    <XStack
                        alignItems="center"
                        justifyContent="flex-start"
                        marginBottom="$1"
                    >
                        <Button
                            circular size="$3" backgroundColor="transparent"
                            onPress={() => navigation.goBack()}
                            icon={<ChevronLeft size={24} color={colors.primary} />}
                        />
                        <SizableText size="$8" fontWeight="812" color={colors.primary} letterSpacing={-1}>Steering Certificate</SizableText>
                    </XStack>
                    <Text paddingStart={"$7"} fontSize={13} color={colors.textSecondary}>
                        {items.length} tasks · {inProgressCount} in progress
                    </Text>
                </YStack>

                <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 64 }}>
                    <XStack paddingHorizontal="$4" alignItems="center" justifyContent="space-between"
                            marginTop="$4" marginBottom="$3">
                        <Text fontSize={12} fontWeight="700" color={colors.textSecondary}
                              textTransform="uppercase" letterSpacing={0.8}>
                            All Tasks
                        </Text>
                        <Text fontSize={13} fontWeight="500" color={colors.textSecondary}>
                            {sortedItems.length} shown
                        </Text>
                    </XStack>

                    <YStack paddingHorizontal="$4" gap="$3">
                        {sortedItems.map((item) => (
                            <SteeringCertificateTaskCard
                                key={item.task.id}
                                item={item}
                                onPress={handlePressTask}
                            />
                        ))}

                        {sortedItems.length === 0 && (
                            <YStack alignItems="center" justifyContent="center" paddingVertical="$10" gap="$2">
                                <Search size={48} color={colors.accent} />
                                <Text fontSize={16} fontWeight="700" color={colors.textSecondary} marginTop="$2">
                                    No tasks found
                                </Text>
                                <Text fontSize={13} color={colors.accent}>No steering certificate tasks available</Text>
                            </YStack>
                        )}
                    </YStack>
                </ScrollView>
            </YStack>
        </Theme>
    );
}

export default SteeringCertificatesTasksPage;