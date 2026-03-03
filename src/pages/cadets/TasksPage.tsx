import {CadetTask, TaskFilterType} from "@/src/model/cadets/tasks";
import {useEffect, useMemo, useState} from "react";
import getStatusConfig from "@/src/utils/tasks-status";
import {Theme} from "@tamagui/web";
import {SizableText, XStack, YStack, Text, ScrollView} from "tamagui";
import {colors} from "@/src/constants/style";
import {Search, Flame} from "@tamagui/lucide-icons";
import CadetTaskFilters from "@/src/components/cadets/tasks/CadetTaskFilters";
import StatsBar from "@/src/components/cadets/tasks/StatsBar";
import CadetAllTaskCard from "@/src/components/cadets/tasks/all-task-page/CadetAllTaskCard";
import TaskDetails from "@/src/components/cadets/tasks/all-task-page/TaskDetails";
import {database} from "@/src/databaseConfig/index.native";
import Task from "@/src/models/Task";
import TaskAttempt from "@/src/models/TaskAttempt";
import TaskShipType from "@/src/models/TaskShipType";
import {getSelectedShipTypeId} from "@/src/storage/shipType";



const FILTER_OPTIONS: { key: TaskFilterType; label: string }[] = [
    { key: 'all', label: 'All Tasks' },
    { key: 'started', label: 'In Progress' },
    { key: 'finished', label: 'Awaiting' },
    { key: 'signed', label: 'Signed' },
    { key: 'undone', label: 'Undone' }
];

interface TasksPageCadetsProps {
    tasks?: CadetTask[];
    onToggleFavorite?: (id: string) => void;
    onOpenTask?: (task: CadetTask) => void;
}

function mapAttemptStatusToTaskStatus(status?: string): TaskFilterType {
    switch (status) {
        case "approved":
            return "signed";
        case "awaiting_approval":
            return "finished";
        case "redo":
        case "incomplete":
            return "started";
        default:
            return "undone";
    }
}

function TasksPageCadets({tasks = [], onToggleFavorite, onOpenTask}: TasksPageCadetsProps){

    const [activeFilter, setActiveFilter] = useState<TaskFilterType>('all');
    const [selectedTask, setSelectedTask] = useState<CadetTask | null>(null);
    const [sheetOpen, setSheetOpen] = useState(false);
    const [loadedTasks, setLoadedTasks] = useState<CadetTask[]>(tasks);

    useEffect(() => {
        let isMounted = true;

        async function loadTasks() {
            if (tasks.length > 0) {
                if (isMounted) {
                    setLoadedTasks(tasks);
                }
                return;
            }

            try {
                const [allTasks, taskShipTypeLinks, taskAttempts, selectedShipTypeId] = await Promise.all([
                    database.collections.get<Task>("tasks").query().fetch(),
                    database.collections.get<TaskShipType>("task_ship_types").query().fetch(),
                    database.collections.get<TaskAttempt>("task_attempts").query().fetch(),
                    getSelectedShipTypeId(),
                ]);

                const linkedTaskIds = new Set(taskShipTypeLinks.map(link => link.taskId));
                const selectedShipTypeTaskIds = new Set(
                    taskShipTypeLinks
                        .filter(link => link.shipTypeId === selectedShipTypeId)
                        .map(link => link.taskId)
                );

                const latestAttemptByTaskId = new Map<string, TaskAttempt>();
                taskAttempts.forEach(attempt => {
                    const existingAttempt = latestAttemptByTaskId.get(attempt.taskId);
                    if (!existingAttempt || existingAttempt.updatedAt.getTime() < attempt.updatedAt.getTime()) {
                        latestAttemptByTaskId.set(attempt.taskId, attempt);
                    }
                });

                const scopedTasks = allTasks
                    .filter(task => !linkedTaskIds.has(task.id) || selectedShipTypeTaskIds.has(task.id))
                    .map(task => {
                        const latestAttempt = latestAttemptByTaskId.get(task.id);
                        const status = latestAttempt
                            ? mapAttemptStatusToTaskStatus(String(latestAttempt.status))
                            : "undone";

                        return {
                            id: task.id,
                            title: task.title,
                            description: task.description || undefined,
                            category: task.category || undefined,
                            status,
                            completed: status === "signed",
                            isFavorite: task.isStarred,
                            startDate: latestAttempt?.createdAt ?? undefined,
                        } satisfies CadetTask;
                    });

                if (isMounted) {
                    setLoadedTasks(scopedTasks);
                }
            } catch (error) {
                console.error("Failed to load tasks for TasksPage:", error);
                if (isMounted) {
                    setLoadedTasks(tasks);
                }
            }
        }

        loadTasks();

        return () => {
            isMounted = false;
        };
    }, [tasks]);

    const sortedTasks = useMemo(() => {
        return [...loadedTasks].sort((a, b) => {
            const pa = getStatusConfig(a.status).priority;
            const pb = getStatusConfig(b.status).priority;
            return pa - pb;
        });
    }, [loadedTasks]);



    const filterCounts = useMemo(() => {
        const counts: Record<TaskFilterType, number> = {
            all: loadedTasks.length,
            started: 0,
            finished: 0,
            signed: 0,
            undone: 0
        };
        loadedTasks.forEach(t => {
            const s = t.status?.toLowerCase() as TaskFilterType;
            if (s in counts) counts[s]++;
        });
        return counts;
    }, [loadedTasks]);

    const filteredTasks = useMemo(() => {
        if (activeFilter === 'all') return sortedTasks;
        return sortedTasks.filter(t => t.status?.toLowerCase() === activeFilter);
    }, [sortedTasks, activeFilter]);


    const handlePressTask = (task: CadetTask) => {
        setSelectedTask(task);
        setSheetOpen(true);
    };

    const taskPairs = useMemo(() =>{
        const pairs: [CadetTask, CadetTask | null][] = [];
        for (let i = 0; i < filteredTasks.length; i += 2) {
            pairs.push([filteredTasks[i], filteredTasks[i + 1] ?? null])
        }
        return pairs;
    }, [filteredTasks])


    const startedCount = loadedTasks.filter(t => t.status?.toLowerCase() === 'started').length;


    return (
        <Theme name="light">
            <YStack flex={1} backgroundColor={colors.background}>
                <YStack backgroundColor={colors.white} paddingTop="$6"
                        paddingBottom="$4" paddingHorizontal="$4" borderBottomColor={colors.border}
                        borderBottomWidth={1} shadowColor="rgba(0,0,0,0.04)" shadowRadius={8}
                        shadowOffset={{ width: 0, height: 2 }}
                >
                    <XStack marginBottom="$1" alignItems="center" justifyContent="space-between">
                       <SizableText size="$8" fontWeight="812" color={colors.primary} letterSpacing={-1}
                       >
                           My Tasks
                       </SizableText>
                        {startedCount > 0 && (
                            <XStack backgroundColor="#D1FAE5" paddingHorizontal="$3"
                                    paddingVertical="$1.3" borderRadius="$10" alignItems="center" gap="$1.5"
                            >
                                <Flame size={12} color="#059669"/>
                                <Text fontSize={12} fontWeight="700" color="#059669">
                                    {startedCount}
                                </Text>
                            </XStack>
                        )}
                    </XStack>
                    <Text fontSize={13} color={colors.textSecondary} marginBottom="$3" >
                        {loadedTasks.length} tasks · {startedCount} in progress
                    </Text>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                        <XStack paddingBottom="$1">
                            {FILTER_OPTIONS.map(f => (
                                <CadetTaskFilters key={f.key} label={f.label}
                                                  active={activeFilter === f.key} count={filterCounts[f.key]}
                                                  onPress={() => setActiveFilter(f.key)}
                                />
                            ))}
                        </XStack>
                    </ScrollView>
                </YStack>

                <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 32 }}>
                    <YStack marginTop="$4">
                        <StatsBar tasks={sortedTasks}/>
                    </YStack>

                    <XStack paddingHorizontal="$4" alignItems="center" justifyContent="space-between"
                            marginBottom="$3"
                    >
                        <Text fontSize={12} fontWeight="700" color={colors.textSecondary} textTransform="uppercase"
                              letterSpacing={0.8}>
                            {activeFilter === 'all' ? 'All Tasks': FILTER_OPTIONS.find(
                                f => f.key === activeFilter)?.label}
                        </Text>
                        <Text fontSize={13} fontWeight="500" color={colors.textSecondary}>
                            {filteredTasks.length} shown
                        </Text>
                    </XStack>
                    <YStack paddingHorizontal="$4" gap="$3">
                        {taskPairs.map(([taskA, taskB]) => (
                            <XStack key={taskA.id} gap="$3">
                                <CadetAllTaskCard
                                    task={taskA}
                                    onPress={handlePressTask}
                                    onToggleFavorite={onToggleFavorite}
                                />
                                {taskB ? (
                                        <CadetAllTaskCard
                                            task={taskB}
                                            onPress={handlePressTask}
                                            onToggleFavorite={onToggleFavorite}
                                        />
                                    ) : (
                                        <YStack flex={1}/>
                                    )}
                            </XStack>
                            ))}

                        {filteredTasks.length === 0 && (
                            <YStack alignItems="center" justifyContent="center" paddingVertical="$10" gap="$2">
                                <Search size={48} color={colors.accent} />
                                <Text fontSize={16} fontWeight="700" color={colors.textSecondary} marginTop="$2">
                                    No tasks found
                                </Text>
                                <Text fontSize={13} color={colors.accent}>
                                    Try a different filter
                                </Text>
                            </YStack>
                        )}
                    </YStack>
                </ScrollView>
                <TaskDetails task={selectedTask} open={sheetOpen} onClose={() => setSheetOpen(false)}
                                 onToggleFavorite={onToggleFavorite}
                />

            </YStack>
        </Theme>

    )
}

export default TasksPageCadets;
