import {colors} from "@/src/constants/style";
import {CadetTask} from "@/src/model/cadets/tasks";
import {CheckCircle2, Clock, PenTool, Circle, Star} from "@tamagui/lucide-icons";
import {Theme} from "@tamagui/web";
import {Card, XStack, YStack, Text, SizableText, Button} from "tamagui";

interface CadetTaskItemsProps {
    task: CadetTask;
    onPress?: (task: CadetTask) => void;
    onToggleFavorite?: (id: string) => void;
}

const getStatusConfig = (status: string) => {
    const s = status?.toLowerCase();
    switch (s) {
        case 'finished':
            return { color: colors.warning, bg: '#FEF3C7', icon: CheckCircle2, label: 'Waiting for Approval' };
        case 'started':
            return { color: colors.success, bg: '#D1FAE5', icon: Clock, label: 'Started' };
        case 'signed':
            return { color: colors.info, bg: '#DBEAFE', icon: PenTool, label: 'Signed' };
        case 'undone':
        default:
            return { color: colors.textSecondary, bg: colors.border, icon: Circle, label: 'Undone' };
    }
};

function CadetTaskItems({ task, onPress, onToggleFavorite }: CadetTaskItemsProps) {
    const statusConfig = getStatusConfig(task.status);
    const StatusIcon = statusConfig.icon;

    const handleToggleFavorite = (e: any) => {
        e.stopPropagation();
        onToggleFavorite?.(task.id);
    }
    return (
        <Theme name="light">
            <Card size="$4" scale={0.97} hoverStyle={{ scale: 1 }}
                  pressStyle={{ scale: 0.98 }}  onPress={() => onPress?.(task)}
                  backgroundColor={colors.white} borderColor={colors.border} padding="$4"
                  borderRadius="$4" marginBottom="$3" shadowColor="rgba(0,0,0,0.1)"
                  shadowRadius={10} shadowOffset={{ width: 0, height: 4 }}>
                <Card.Header padding={0}>
                    <XStack justifyContent="space-between" alignItems="flex-start">
                        <YStack flex={1} paddingRight="$2">
                            <XStack alignItems="center" marginBottom="$2" flexWrap="wrap" gap="$2">
                                <XStack backgroundColor={statusConfig.bg} paddingHorizontal="$2"
                                    paddingVertical="$1" borderRadius="$10" alignItems="center" >
                                    <StatusIcon size={13} color={statusConfig.color}/>
                                    <Text fontSize={11} fontWeight="721" marginLeft="$1.5" color={statusConfig.color}
                                          textTransform="uppercase">
                                        {statusConfig.label}
                                    </Text>
                                </XStack>
                            </XStack>
                            <SizableText size="$5" fontWeight="819"
                                         color={task.completed ? colors.textSecondary : colors.primary}
                                         textDecorationLine={task.completed ? 'line-through' : 'none'}
                                         numberOfLines={1}
                            >
                                {task.title}
                            </SizableText>
                        </YStack>
                        <Button size="$3" circular backgroundColor="transparent" onPress={handleToggleFavorite}
                                pressStyle={{ backgroundColor: colors.background }}
                                icon={<Star size={22} color={task.isFavorite ? colors.secondary : '#CCCCCC'}
                                    fill={task.isFavorite ? colors.secondary : 'transparent'}
                                />}
                        />
                    </XStack>
                </Card.Header>
                <Card.Footer padding={0} marginTop="$2">
                    <YStack width="100%">
                        {task.description && (
                            <Text fontSize="$3" color={colors.textSecondary} numberOfLines={2} lineHeight="$4">
                                {task.description}
                            </Text>
                        )}
                        {task.completed && (
                            <XStack marginTop="$3" alignItems="center" gap="$1">
                                <CheckCircle2 size={14} color={colors.success}/>
                                <Text marginLeft="$2" fontSize={12} color={colors.success} fontWeight="600">
                                    Task Completed
                                </Text>
                            </XStack>
                        )}
                    </YStack>
                </Card.Footer>
            </Card>
        </Theme>
    )
}


export default CadetTaskItems;