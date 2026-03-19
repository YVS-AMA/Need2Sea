import {Button, Card, Progress, Text, XStack, YStack} from "tamagui";
import {colors} from "@/src/constants/style";
import {CheckCircle2, Ship} from "@tamagui/lucide-icons";
import {TaskAttemptStatus} from "@/src/models/TaskAttemptStatus";
import {TaskWithCompetencyAndStatus} from "@/src/models/TaskWithCompetencyAndStatus";

interface GeneralProgressProps {
    tasks: TaskWithCompetencyAndStatus[];
    onPress: () => void;
}

function GeneralProgressCard({tasks, onPress}: GeneralProgressProps) {
    const completedCount = tasks.filter(t => t.status === TaskAttemptStatus.approved).length;
    const percentage = tasks.length > 0 ? (completedCount / tasks.length) * 100 : 0;

    const visibleTags = tasks.slice(0, 3);
    const remainingCount = tasks.length - 3;

    return (
        <Card border="1px solid" padding="$5"
              borderRadius={20} backgroundColor={colors.white}
        >
            <YStack gap="$4">
                <XStack justifyContent="space-between" alignItems="center">
                    <YStack gap="$1">
                        <Text color={colors.textSecondary} fontSize={12} fontWeight="700" letterSpacing={1}>
                            OVERALL PROGRESS
                        </Text>
                        <Text color={colors.textPrimary} fontSize={22} fontWeight="800">
                            Steering Tasks
                        </Text>
                    </YStack>
                    <YStack backgroundColor={colors.background} p="$3" borderRadius={50}>
                        <Ship color={colors.primary} size={28} />
                    </YStack>
                </XStack>

                <YStack gap="$2">
                    <XStack justifyContent="space-between" alignItems="flex-end">
                        <Text color={colors.primary} fontWeight="800" fontSize={24}>
                            {Math.round(percentage)}%
                        </Text>
                        <Text color={colors.textMuted} fontSize={14} marginBottom={4}>
                            {completedCount} of {tasks.length} tasks
                        </Text>
                    </XStack>
                    <Progress value={percentage} height={10} backgroundColor={colors.background}>
                        <Progress.Indicator backgroundColor={colors.primary} />
                    </Progress>
                </YStack>


                <XStack flexWrap="wrap" gap="$2">
                    {visibleTags.map((tag) => (
                        <XStack key={tag.task.id} backgroundColor="rgba(9, 99, 126, 0.08)"
                                px="$2" py="$1" borderRadius={6} alignItems="center" gap="$1"
                        >
                            <CheckCircle2 size={12} color={colors.primary} />
                            <Text fontSize={11} color={colors.primary} fontWeight="600">
                                {tag.task.title}
                            </Text>
                        </XStack>
                    ))}
                    {remainingCount > 0 && (
                            <Text fontSize={11} color={colors.textMuted} alignSelf="center" fontWeight="600" marginLeft="$1">
                                +{remainingCount} more
                            </Text>
                    )}
                </XStack>
                <Button onPress={onPress} backgroundColor={colors.primary} borderRadius={12}>
                    <Button.Text color={colors.white} fontWeight="$5">
                        View All Tasks
                    </Button.Text>
                </Button>
            </YStack>
        </Card>
    )

}

export default GeneralProgressCard;