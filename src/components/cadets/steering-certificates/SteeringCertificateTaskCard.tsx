import {ChevronRight, Tag} from "@tamagui/lucide-icons";
import getStatusConfig from "@/src/utils/tasks-status";
import {TaskAttemptStatus} from "@/src/models/TaskAttemptStatus";
import {Theme} from "@tamagui/web";
import {Card, Separator, SizableText, XStack, YStack} from "tamagui";
import {colors} from "@/src/constants/style";
import {TaskWithCompetencyAndStatus} from "@/src/models/TaskWithCompetencyAndStatus";

function SteeringCertificateTaskCard({ item, onPress }: { item: TaskWithCompetencyAndStatus; onPress?: (item: TaskWithCompetencyAndStatus) => void }) {
    const { task, status } = item;
    const statusConfig = getStatusConfig(status);
    const StatusIcon = statusConfig.icon;
    const isInProgress = status === TaskAttemptStatus.incomplete;
    const isApproved = status === TaskAttemptStatus.approved;

    return (
        <Theme name="light">
            <Card
                onPress={() => onPress?.(item)}
                backgroundColor={colors.white}
                borderColor={isInProgress ? colors.accent : colors.border}
                padding="$3.5"
                borderWidth={isInProgress ? 1.5 : 1}
                borderRadius="$5"
                shadowColor="rgba(0,0,0,0.08)"
                shadowRadius={12}
                shadowOffset={{ width: 0, height: 4 }}
                pressStyle={{ scale: 0.99 }}
                hoverStyle={{ scale: 1.005 }}
            >
                <XStack justifyContent="space-between" alignItems="center" marginBottom="$2">
                    <XStack
                        backgroundColor={statusConfig.bg}
                        paddingHorizontal="$2"
                        paddingVertical="$1"
                        borderRadius="$10"
                        alignItems="center"
                        gap="$1"
                    >
                        <StatusIcon size={11} color={statusConfig.color} />
                        <SizableText fontSize={10} fontWeight="700" color={statusConfig.color}
                              textTransform="uppercase" letterSpacing={0.4}>
                            {statusConfig.label}
                        </SizableText>
                    </XStack>
                </XStack>

                <SizableText
                    size="$4"
                    fontWeight="800"
                    color={isApproved ? colors.textSecondary : colors.primary}
                    textDecorationLine={isApproved ? 'line-through' : 'none'}
                    numberOfLines={2}
                    lineHeight={20}
                    marginBottom="$2"
                    letterSpacing={-0.2}
                >
                    {task.title}
                </SizableText>

                {task.description && (
                    <SizableText fontSize={12} color={colors.textSecondary} numberOfLines={3}
                          lineHeight={17} marginBottom="$2.5">
                        {task.description}
                    </SizableText>
                )}

                <YStack flex={1} />
                <YStack gap="$1.5">
                    {task.category && (
                        <XStack alignItems="center" gap="$1">
                            <Tag size={11} color={colors.textSecondary} />
                            <SizableText fontSize={11} color={colors.textSecondary} fontWeight="500">
                                {task.category}
                            </SizableText>
                        </XStack>
                    )}
                    <Separator marginVertical="$1.5" borderColor={colors.border} />
                    <XStack
                        alignItems="center"
                        justifyContent="space-between"
                        backgroundColor={isInProgress ? '#F0FDF4' : colors.background}
                        borderRadius="$3"
                        paddingHorizontal="$2"
                        paddingVertical="$1.5"
                    >
                        <SizableText fontSize={12} fontWeight="700"
                              color={isInProgress ? colors.success : colors.primary}>
                            View Details
                        </SizableText>
                        <ChevronRight size={13} color={isInProgress ? colors.success : colors.primary} />
                    </XStack>
                </YStack>
            </Card>
        </Theme>
    );
}
export default SteeringCertificateTaskCard;