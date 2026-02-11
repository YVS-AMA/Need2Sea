import {Task, Text, TouchableOpacity, View} from "react-native";
import {styles} from "@/src/constants/style";
import CadetTaskItems from "@/src/components/cadets/CadetTaskItems";


interface TaskSectionProps {
    title: string,
    tasks: Task[],
    maxVisible?: number,
    onSeeMore?: () => void,
    onTaskPress?: (task: Task) => void,
    emptyMessage?: string
}
function CadetTasksCard({
    title, tasks, maxVisible = 3, onSeeMore, onTaskPress, emptyMessage = 'No tasks'} : TaskSectionProps
) {
    const visibleTasks = tasks.slice(0, maxVisible);
    const hasMoreTasks = tasks.length > maxVisible;

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>{title}</Text>
                <View style={styles.badge}>
                    <Text></Text>
                </View>
            </View>

            {tasks.length === 0 ? (
                <View style={styles.emptyContainer}>
                    <Text style={styles.emptyText}>
                        {emptyMessage}
                    </Text>
                </View>
            ) : (
                <>
                    <View style={styles.taskList}>
                        {visibleTasks.map(task => (
                            <CadetTaskItems key={task.id} task={task} onPress={onTaskPress}/>
                        ))}
                    </View>

                    {hasMoreTasks && onSeeMore && (
                        <TouchableOpacity style={styles.seeMoreButton}
                                          onPress={onSeeMore}
                                          activeOpacity={0.7}>
                            <Text style={styles.seeMoreText}>
                                See More ({tasks.length - maxVisible} more)
                            </Text>
                            <Text style={styles.arrow}>→</Text>
                        </TouchableOpacity>
                    )}
                </>
            )}
        </View>
    )
}

export default CadetTasksCard;