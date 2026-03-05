import {CadetTask, TaskFilterType} from "@/src/model/cadets/tasks";
import React, {useMemo, useState} from "react";
import getStatusConfig from "@/src/utils/tasks-status";
import {Theme} from "@tamagui/web";
import {SizableText, XStack, YStack, Text, ScrollView} from "tamagui";
import {colors} from "@/src/constants/style";
import {Search, Flame} from "@tamagui/lucide-icons";
import CadetTaskFilters from "@/src/components/cadets/tasks/CadetTaskFilters";
import StatsBar from "@/src/components/cadets/tasks/StatsBar";
import CadetAllTaskCard from "@/src/components/cadets/tasks/all-task-page/CadetAllTaskCard";
import TaskDetails from "@/src/components/cadets/tasks/all-task-page/TaskDetails";
import Navbar from "@/src/components/cadets/Navbar";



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


function TasksPageCadets({tasks = [], onToggleFavorite, onOpenTask}: TasksPageCadetsProps){

    const [activeFilter, setActiveFilter] = useState<TaskFilterType>('all');
    const [selectedTask, setSelectedTask] = useState<CadetTask | null>(null);
    const [sheetOpen, setSheetOpen] = useState(false);

    const sortedTasks = useMemo(() => {
        return [...tasks].sort((a, b) => {
            const pa = getStatusConfig(a.status).priority;
            const pb = getStatusConfig(b.status).priority;
            return pa - pb;
        });
    }, [tasks]);



    const filterCounts = useMemo(() => {
        const counts: Record<TaskFilterType, number> = {
            all: tasks.length,
            started: 0,
            finished: 0,
            signed: 0,
            undone: 0
        }
        tasks.forEach(t => {
            const s = t.status?.toLowerCase() as TaskFilterType;
            if (s in counts) counts[s]++;
        })
        return counts;
    }, [tasks]);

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


    const startedCount = tasks.filter(t => t.status?.toLowerCase() === 'started').length;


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
                        {tasks.length} tasks · {startedCount} in progress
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
                <Navbar currentRoute={"Tasks"}/>

            </YStack>
        </Theme>

    )
}

export default TasksPageCadets;