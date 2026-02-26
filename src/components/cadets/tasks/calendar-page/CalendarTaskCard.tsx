import {CadetTask} from "@/src/model/cadets/tasks";
import { Card, XStack, YStack, Text, Circle } from 'tamagui';
import {colors} from "@/src/constants/style";
import {CheckCircle2} from "@tamagui/lucide-icons";

function CalendarTaskCard({task}: { task: CadetTask}) {
    return (
        <Card p="$3" mb="$3" borderColor={colors.secondary} borderWidth={1} borderRadius="$2" >
            <XStack ai="center" gap="$3">
                {task.completed ? (
                    <CheckCircle2 size={24} color={colors.success}/>
                ) : (
                    <Circle size={24} borderWidth={2} borderColor={colors.warning}/>
                )}

                <YStack f={1}>
                    <Text fontWeight="600" fontSize="$3" color={colors.textPrimary} >
                        {task.title}
                    </Text>
                    <Text fontSize="$2" color={colors.textSecondary} >
                        Status: {task.status.toUpperCase()}
                    </Text>
                </YStack>

                <Text fontSize="$2" color={colors.accent} fontWeight="bold">
                    {task.category || 'General'}
                </Text>
            </XStack>
        </Card>
    )
}

export default CalendarTaskCard;