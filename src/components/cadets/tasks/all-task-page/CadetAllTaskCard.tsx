import { memo } from "react";
import getStatusConfig from "@/src/utils/tasks-status";
import { TaskAttemptStatus } from "@/src/models/TaskAttemptStatus";
import { Theme } from "@tamagui/web";
import { Card, XStack, Text, SizableText, YStack, Separator } from "tamagui";
import { colors } from "@/src/constants/style";
import { ChevronRight, Star, Tag } from "@tamagui/lucide-icons";
import { Pressable } from "react-native";
import {TaskWithCompetencyAndStatus} from "@/src/models/TaskWithCompetencyAndStatus";

interface CadetAllTaskCardProps {
    item: TaskWithCompetencyAndStatus;
    isStarred: boolean;
    onPress?: (item: TaskWithCompetencyAndStatus) => void;
    onToggleStar?: (item: TaskWithCompetencyAndStatus, nextValue: boolean) => Promise<boolean> | void;
}

function CadetAllTaskCard({ item, isStarred, onPress, onToggleStar }: CadetAllTaskCardProps) {
    const { task, status } = item;
    const statusConfig = getStatusConfig(status);
    const StatusIcon = statusConfig.icon;
    const isInProgress = status === TaskAttemptStatus.incomplete;
    const isApproved = status === TaskAttemptStatus.approved;

    return (
        <Theme name="light">
            <Card flex={1} minWidth={0} scale={0.92} hoverStyle={{ scale: 1 }}
                  pressStyle={{ scale: 0.93 }} onPress={() => onPress?.(item)}
                  backgroundColor={colors.white}
                  borderColor={isInProgress ? colors.accent : colors.border}
                  padding="$3.5" borderWidth={isInProgress ? 1.5 : 1}
                  borderRadius="$5" shadowColor="rgba(0,0,0,0.08)"
                  shadowRadius={12} shadowOffset={{ width: 0, height: 4 }}
            >
                <XStack justifyContent="space-between" alignItems="center" marginBottom="$2">
                    <XStack backgroundColor={statusConfig.bg}
                            paddingHorizontal="$2" paddingVertical="$1"
                            borderRadius="$10" alignItems="center" gap="$1"
                    >
                        <StatusIcon size={11} color={statusConfig.color} />
                        <Text fontSize={10} fontWeight="700" color={statusConfig.color}
                              textTransform="uppercase" letterSpacing={0.4}>
                            {statusConfig.label}
                        </Text>
                    </XStack>
                    <Pressable
                        onPress={async (e) => {
                            e.stopPropagation?.();
                            await onToggleStar?.(item, !isStarred);
                        }}
                        hitSlop={8}
                    >
                        <Star size={17}
                              color={isStarred ? colors.star : '#D1D5DB'}
                              fill={isStarred ? colors.star : 'transparent'} />
                    </Pressable>
                </XStack>

                <SizableText size="$4" fontWeight="800"
                             color={isApproved ? colors.textSecondary : colors.primary}
                             textDecorationLine={isApproved ? 'line-through' : 'none'}
                             numberOfLines={2} lineHeight={20} marginBottom="$2" letterSpacing={-0.2}
                >
                    {task.title}
                </SizableText>

                {task.description && (
                    <Text fontSize={12} color={colors.textSecondary} numberOfLines={3}
                          lineHeight={17} marginBottom="$2.5">
                        {task.description}
                    </Text>
                )}

                <YStack flex={1} />
                <YStack gap="$1.5">
                    {item.competency && (
                        <XStack alignItems="center" gap="$1">
                            <Tag size={11} color={colors.textSecondary} />
                            <Text fontSize={12} color={colors.textSecondary} fontWeight="500">
                                {item.competency}
                            </Text>
                        </XStack>
                    )}
                    <Separator marginVertical="$1.5" borderColor={colors.border} />
                    <XStack alignItems="center" justifyContent="space-between"
                            backgroundColor={isInProgress ? '#F0FDF4' : colors.background}
                            borderRadius="$3" paddingHorizontal="$2" paddingVertical="$1.5"
                    >
                        <Text fontSize={12} fontWeight="700"
                              color={isInProgress ? colors.success : colors.primary}>
                            View Details
                        </Text>
                        <ChevronRight size={13} color={isInProgress ? colors.success : colors.primary} />
                    </XStack>
                </YStack>
            </Card>
        </Theme>
    );
}

export default memo(CadetAllTaskCard);
