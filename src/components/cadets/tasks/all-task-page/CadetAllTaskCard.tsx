import {CadetTask} from "@/src/model/cadets/tasks";
import getStatusConfig from "@/src/utils/tasks-status";
import {Theme} from "@tamagui/web";
import {Card, XStack, Text, SizableText, YStack, Separator} from "tamagui";
import {colors} from "@/src/constants/style";
import {Calendar, ChevronRight, Star, Tag} from "@tamagui/lucide-icons";
import { Pressable } from "react-native";

interface CadetAllTaskCardProps {
    task: CadetTask;
    onPress?: (task: CadetTask) => void;
    onToggleFavorite?: (id: string) => void;
}

function CadetAllTaskCard({ task, onPress, onToggleFavorite }: CadetAllTaskCardProps) {
    const statusConfig = getStatusConfig(task.status);
    const StatusIcon = statusConfig.icon;
    const isStarted = task.status?.toLowerCase() === 'started';

    return (
        <Theme name="light">
            <Card flex={1} minWidth={0} scale={0.92} hoverStyle={{ scale: 1}}
                  pressStyle={{ scale: 0.93}} onPress={() => onPress?.(task)}
                  backgroundColor={colors.white} borderColor={isStarted ? '#A7F3D0' : colors.border} padding="$3.5"
                  borderWidth={isStarted ? 1.5 : 1} borderRadius="$5"
                  shadowColor="rgba(0,0,0,0.08)"
                  shadowRadius={12} shadowOffset={{ width: 0, height: 4 }}
            >
                <XStack justifyContent="space-between" alignItems="center" marginBottom="$2" >
                    <XStack backgroundColor={statusConfig.bg}
                            paddingHorizontal="$2" paddingVertical="$1"
                            borderRadius="$10" alignItems="center" gap="$1"
                    >
                        <StatusIcon size={11} color={statusConfig.color}/>
                        <Text fontSize={10} fontWeight="700" color={statusConfig.color}
                              textTransform="uppercase" letterSpacing={0.4}>
                            {statusConfig.label}
                        </Text>
                    </XStack>
                    <Pressable onPress={(e) => {
                        e.stopPropagation?.();
                        onToggleFavorite?.(task.id)}}
                               hitSlop={8}
                    >
                        <Star size={17} color={task.isFavorite ? colors.secondary : '#D1D5DB'}
                              fill={task.isFavorite ? colors.secondary : 'transparent'}/>
                    </Pressable>
                </XStack>

                <SizableText size="$4" fontWeight="800" color={task.completed ? colors.textSecondary : colors.primary}
                             textDecorationLine={task.completed ? 'line-through' : 'none'}
                             numberOfLines={2} lineHeight={20} marginBottom="$2" letterSpacing={-0.2}
                >
                    {task.title}
                </SizableText>
                {task.description && (
                    <Text fontSize={12} color={colors.textSecondary} numberOfLines={3}
                          lineHeight={17} marginBottom="$2.5"
                    >
                        {task.description}
                    </Text>
                )}
                <YStack flex={1}/>
                <YStack gap="$1.5">
                    {task.startDate && (
                    <XStack alignItems="center" gap="$1">
                        <Calendar size={11} color={colors.textSecondary}/>
                        <Text fontSize={11} color={colors.textSecondary}
                              fontWeight="500">{task.startDate ? task.startDate : "Not started yet"}
                        </Text>
                    </XStack>
                    )}
                    {task.category && (
                        <XStack alignItems="center" gap="$1">
                            <Tag size={11} color={colors.textSecondary} />
                            <Text fontSize={11} color={colors.textSecondary} fontWeight="500">{task.category}
                            </Text>
                        </XStack>
                    )}

                    <Separator marginVertical="$1.5" borderColor={colors.border} />

                    <XStack alignItems="center" justifyContent="space-between"
                            backgroundColor={isStarted ? '#F0FDF4' : colors.background}
                            borderRadius="$3" paddingHorizontal="$2" paddingVertical="$1.5"
                    >
                        <Text fontSize={12} fontWeight="700" color={isStarted ? '#059669' : colors.primary}>
                            View Details
                        </Text>
                        <ChevronRight size={13} color={isStarted ? '#059669' : colors.primary} />
                    </XStack>


                </YStack>



            </Card>
        </Theme>

    )
}

export default CadetAllTaskCard;