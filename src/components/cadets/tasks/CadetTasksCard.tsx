import { colors} from "@/src/constants/style";
import { View, Text, YStack, XStack, Card} from 'tamagui';
import {CadetTask} from "@/src/model/cadets/tasks";
import { ChevronRight } from '@tamagui/lucide-icons';
import {TouchableOpacity} from "react-native";
import CadetTaskItems from "@/src/components/cadets/tasks/CadetTaskItems";
import {stylesCadet} from "@/src/constants/cadet-task.style";


interface TaskSectionProps {
    title: string,
    tasks: CadetTask[],
    maxVisible?: number,
    onSeeMore?: () => void,
    onTaskPress?: (task: CadetTask) => void,
    emptyMessage?: string
}
function CadetTasksCard({
    title, tasks, maxVisible = 3, onSeeMore, onTaskPress, emptyMessage = 'No tasks'} : TaskSectionProps
) {
    const visibleTasks = tasks.slice(0, maxVisible);
    const hasMoreTasks = tasks.length > maxVisible;

    return (
        <Card backgroundColor="$background" padding="$4" borderRadius="$4"
              marginVertical="$2" marginHorizontal="$3" style={stylesCadet.card}>

            <XStack justifyContent="space-between" alignItems="center" marginBottom="$3">
                <XStack alignItems="center" gap="$2">
                    <Text fontSize="$6" fontWeight="700" color={colors.primary}>
                        {title}
                    </Text>
                    <View backgroundColor={colors.accent}
                          paddingHorizontal="$2.5"
                          paddingVertical="$1"
                          borderRadius="$10">
                        <Text fontSize="$2" fontWeight="600" color={colors.background}>
                            {tasks.length}</Text>
                    </View>
                </XStack>
            {hasMoreTasks && onSeeMore && (
                <TouchableOpacity onPress={onSeeMore} activeOpacity={0.7}
                    style={stylesCadet.seeMoreButton}>
                    <XStack alignItems="center" gap="$1">
                        <Text fontSize="$3" fontWeight="600" color={colors.secondary}>See more
                        </Text>
                        <ChevronRight size={16} color={colors.secondary}></ChevronRight>

                    </XStack>
                </TouchableOpacity>
            )}
            </XStack>
            {tasks.length === 0 ? (
                <View
                    backgroundColor="#EBF4F6"
                    padding="$4"
                    borderRadius="$3"
                    alignItems="center"
                    justifyContent="center"
                    minHeight={120}>
                    <Text fontSize="$4" color={colors.background} textAlign="center">
                        {emptyMessage}
                    </Text>
                </View>
            ): (
                <YStack gap="$2">
                    {visibleTasks.map(task => (
                        <View key={task.id} animation="quick" opacity={1}
                              scale={1} style={{opacity: 1 - (0.05)}}>
                            <CadetTaskItems task={task} onPress={onTaskPress}/>
                        </View>
                    ))}
                </YStack>
            )}
        </Card>
    )
}

export default CadetTasksCard;