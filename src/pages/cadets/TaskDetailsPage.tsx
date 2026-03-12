import React, {useMemo} from "react";
import { ScrollView, XStack, Text, Button, SizableText, Separator, YStack } from "tamagui";
import { colors } from "@/src/constants/style";
import { ArrowUpRight, Tag, ChevronLeft, Star } from "@tamagui/lucide-icons";
import { useNavigation, useRoute, RouteProp } from "@react-navigation/native";
import { toast } from "sonner-native";

import { database } from "@/src/databaseConfig/index.native";
import { useObservable } from "@/src/hooks/use-observable";
import getStatusConfig from "@/src/utils/tasks-status";
import Task from "@/src/models/Task";
import TaskAttempt from "@/src/models/TaskAttempt";
import { Q } from "@nozbe/watermelondb";

type RootStackParamList = {
    TaskDetails: { taskId: string };
};

function TaskDetailsPage() {
    const navigation = useNavigation();
    const { params } = useRoute<RouteProp<RootStackParamList, 'TaskDetails'>>();

    const taskQuery = useMemo(
        () => database.get<Task>('tasks').findAndObserve(params.taskId),
        [params.taskId]
    );

    const latestAttemptQuery = useMemo(
        () => database.get<TaskAttempt>('task_attempts')
            .query(Q.where('task_id', params.taskId), Q.sortBy('created_at', Q.desc), Q.take(1))
            .observe(),
        [params.taskId]
    );

    const task = useObservable(taskQuery);
    const latestAttempt = useObservable(latestAttemptQuery);

    const handleToggleStar = async () => {
        if (!task) return;
        try {
            await database.write(async () => {
                await task.update(t => {
                    t.isStarred = !t.isStarred;
                });
            });
        } catch (error) {
            toast.error("Failed to update star status");
        }
    };

    if (!task) return null;

    const currentStatus = latestAttempt?.[0]?.status ?? null;
    const statusConfig = getStatusConfig(currentStatus);
    const StatusIcon = statusConfig.icon;

    return (
        <YStack flex={1} backgroundColor={colors.background}>
            <XStack
                paddingTop="$6"
                paddingHorizontal="$4"
                paddingBottom="$3"
                alignItems="center"
                justifyContent="space-between"
                backgroundColor={colors.white}
                borderBottomWidth={1}
                borderBottomColor={colors.border}
            >
                <Button
                    circular
                    size="$3"
                    backgroundColor="transparent"
                    onPress={() => navigation.goBack()}
                    icon={<ChevronLeft size={24} color={colors.primary} />}
                />

                <SizableText fontWeight="700" color={colors.primary}>Task Details</SizableText>

                <Button
                    circular
                    size="$3"
                    backgroundColor="transparent"
                    onPress={handleToggleStar}
                    icon={
                        <Star
                            size={22}
                            color={task.isStarred ? colors.star : colors.textSecondary}
                            fill={task.isStarred ? colors.star : "transparent"}
                        />
                    }
                />
            </XStack>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: "$5" }}>

                <XStack marginBottom="$4">
                    <XStack
                        backgroundColor={statusConfig.bg}
                        paddingHorizontal="$3"
                        paddingVertical="$1.5"
                        borderRadius="$10"
                        alignItems="center"
                        gap="$1.5"
                    >
                        <StatusIcon size={13} color={statusConfig.color} />
                        <Text fontSize={12} fontWeight="700" color={statusConfig.color}
                              textTransform="uppercase" letterSpacing={0.5}>
                            {statusConfig.label}
                        </Text>
                    </XStack>
                </XStack>

                <SizableText size="$7" fontWeight="819" color={colors.primary} letterSpacing={-0.5}
                             marginBottom="$3" lineHeight={34}>
                    {task.title}
                </SizableText>

                <Separator marginBottom="$4" borderColor={colors.border} />

                {task.description && (
                    <YStack marginBottom="$6">
                        <Text fontSize={13} fontWeight="700" color={colors.textSecondary}
                              textTransform="uppercase" letterSpacing={1} marginBottom="$2">
                            Description
                        </Text>
                        <Text fontSize={15} color={colors.textPrimary} lineHeight={24} fontWeight="400">
                            {task.description}
                        </Text>
                    </YStack>
                )}

                {task.category && (
                    <XStack alignItems="center" gap="$3" backgroundColor={colors.white} padding="$3"
                            borderRadius="$4" borderColor={colors.border} borderWidth={1} marginBottom="$3"
                    >
                        <XStack backgroundColor="#F0FDF4" padding="$2" borderRadius="$3">
                            <Tag size={16} color="#059669" />
                        </XStack>
                        <YStack>
                            <Text fontSize={11} fontWeight="600" color={colors.textSecondary}
                                  textTransform="uppercase" letterSpacing={0.5}>
                                Category
                            </Text>
                            <Text fontSize={14} fontWeight="600" color={colors.textPrimary}>
                                {task.category}
                            </Text>
                        </YStack>
                    </XStack>
                )}

                <YStack marginTop="$4">
                    <Button size="$5" backgroundColor={colors.primary} borderRadius="$5"
                            iconAfter={<ArrowUpRight size={18} color={colors.white} />}>
                        <Text fontWeight="700" color={colors.white} fontSize={15}>Begin Task Assessment</Text>
                    </Button>
                </YStack>
            </ScrollView>
        </YStack>
    );
}

export default TaskDetailsPage;