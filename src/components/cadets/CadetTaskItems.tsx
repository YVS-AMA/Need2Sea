import {TouchableOpacity, Text, View} from "react-native";
import {styles} from "@/src/constants/style";

interface CadetTask {
    id: string;
    title: string;
    description?: string;
    status: string;
    completed: boolean;
}

interface CadetTaskItemsProps {
    task: CadetTask;
    onPress?: (task: CadetTask) => void;
}

function CadetTaskItems({ task, onPress }: CadetTaskItemsProps) {
    return (
        <TouchableOpacity
            style={[styles.container, task.completed && styles.completedContainer]}
            onPress={() => onPress?.(task)}
            activeOpacity={0.7}>
            <View style={styles.content}>
                <View style={styles.header}>
                    <Text style={[styles.title, task.completed && styles.completedText]}>
                        {task.title}
                    </Text>
                    {task.status && (
                        <View
                            style={[
                                styles.priorityBadge
                            ]}>
                            <Text style={styles.statusText}>
                                {task.status.toUpperCase()}
                            </Text>
                        </View>
                    )}
                </View>

                {task.description && (
                    <Text
                        style={[styles.description, task.completed && styles.completedText]}
                        numberOfLines={2}>
                        {task.description}
                    </Text>
                )}
            </View>
        </TouchableOpacity>
    )
}


export default CadetTaskItems;