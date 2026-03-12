import { TaskWithStatus } from "@/src/hooks/cadets/use-tasks-with-status-for-ship-type";
import getStatusConfig from "@/src/utils/tasks-status";
import { TaskAttemptStatus } from "@/src/models/TaskAttemptStatus";
import { ScrollView, Sheet, XStack, Text, Button, SizableText, Separator, YStack } from "tamagui";
import { colors } from "@/src/constants/style";
import { ArrowUpRight, BadgeCheck, Tag } from "@tamagui/lucide-icons";

interface TaskDetailsProps {
    item: TaskWithStatus | null;
    open: boolean;
    onClose: () => void;
}

function TaskDetails({ item, open, onClose }: TaskDetailsProps) {
    if (!item) return null;
    const { task, status } = item;
    const statusConfig = getStatusConfig(status);
    const StatusIcon = statusConfig.icon;

    return (
        <Sheet modal open={open} onOpenChange={(v: boolean) => !v && onClose()} snapPoints={[85]}>
            <Sheet.Overlay />
            <Sheet.Handle />
            <Sheet.Frame backgroundColor={colors.background} padding="$5">
                <ScrollView showsVerticalScrollIndicator={false}>
                    <XStack justifyContent="space-between" alignItems="flex-start" marginBottom="$4">
                        <XStack backgroundColor={statusConfig.bg} paddingHorizontal="$3"
                                paddingVertical="$1.5" borderRadius="$10" alignItems="center" gap="$1.5"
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
                        <YStack marginBottom="$4">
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

                    {status === TaskAttemptStatus.approved && (
                        <XStack backgroundColor="#D1FAE5" borderRadius="$4" padding="$3"
                                alignItems="center" gap="$2" marginBottom="$4"
                        >
                            <BadgeCheck size={18} color="#059669" />
                            <Text fontSize={14} fontWeight="700" color="#059669">Task Approved</Text>
                        </XStack>
                    )}

                    <YStack gap="$2">
                        <Button size="$5" backgroundColor={colors.primary} borderRadius="$5"
                                iconAfter={<ArrowUpRight size={18} color={colors.white} />}>
                            <Text fontWeight="700" color={colors.white} fontSize={15}>Open Full Task</Text>
                        </Button>
                        <Button size="$4" backgroundColor="transparent" borderColor={colors.border}
                                borderWidth={1} borderRadius="$5" onPress={onClose}>
                            <Text fontWeight="600" color={colors.textSecondary} fontSize={14}>Close</Text>
                        </Button>
                    </YStack>
                </ScrollView>
            </Sheet.Frame>
        </Sheet>
    );
}

export default TaskDetails;