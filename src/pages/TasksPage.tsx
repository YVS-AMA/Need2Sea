import {useMemo, useState} from "react";
import {Theme} from "@tamagui/web";
import {ScrollView, SizableText, Text, XStack, YStack} from "tamagui";
import {colors} from "@/src/constants/style";
import {Flame, Search} from "@tamagui/lucide-icons";
import CadetTaskFilters from "@/src/components/cadets/tasks/CadetTaskFilters";
import CadetAllTaskCard from "@/src/components/cadets/tasks/all-task-page/CadetAllTaskCard";
import getStatusConfig from "@/src/utils/tasks-status";
import {TaskAttemptStatus} from "@/src/models/TaskAttemptStatus";
import LoadingPage from "@/src/pages/LoadingPage";
import {useNavigation} from "@react-navigation/native";
import {CadetMainStackParamList} from "@/src/navigation/CadetMainStack";
import {NativeStackNavigationProp} from "@react-navigation/native-stack";
import Navbar from "@/src/components/Navbar";
import {TaskWithStatus} from "@/src/models/TaskWithStatus";
import useTasksWithStatusForShipType from "@/src/hooks/cadets/use-tasks-with-status-for-ship-type";
import {useRole} from "@/src/hooks/useRole";
import {Role} from "@/src/models/Role";
import useHydrographyTasksWithStatus from "@/src/hooks/use-hydrography-tasks";

type FilterType = 'all' | 'incomplete' | 'completed' | 'approved' | 'redo' | 'undone';

const FILTER_OPTIONS: { key: FilterType; label: string }[] = [
    { key: 'all',        label: 'All Tasks'   },
    { key: 'completed',  label: 'Awaiting'    },
    { key: 'approved',   label: 'Approved'    },
    { key: 'redo',       label: 'Redo'        },
    { key: 'undone',     label: 'Undone'      },
];

function statusKey(status: TaskAttemptStatus | null): FilterType {
    if (status === null) return 'undone';
    return TaskAttemptStatus[status] as FilterType;
}

function TasksPageCadets() {
    const role = useRole();
    const items = role == Role.cadet ? useTasksWithStatusForShipType() : useHydrographyTasksWithStatus();
    const navigation = useNavigation<NativeStackNavigationProp<CadetMainStackParamList>>();

    if (!items) {
        return <LoadingPage/>
    }


    const [activeFilter, setActiveFilter] = useState<FilterType>('all');

    const sortedItems = useMemo(() =>
        [...items].sort((a, b) =>
            getStatusConfig(a.status).priority - getStatusConfig(b.status).priority
        ), [items]);

    const filterCounts = useMemo(() => {
        const counts = { all: items.length, incomplete: 0, completed: 0, approved: 0, redo: 0, undone: 0 };
        items.forEach(({ status }) => { counts[statusKey(status)]++; });
        return counts;
    }, [items]);

    const filteredItems = useMemo(() => {
        if (activeFilter === 'all') return sortedItems;
        return sortedItems.filter(i => statusKey(i.status) === activeFilter);
    }, [sortedItems, activeFilter]);

    const itemPairs = useMemo(() => {
        const pairs: [TaskWithStatus, TaskWithStatus | null][] = [];
        for (let i = 0; i < filteredItems.length; i += 2) {
            pairs.push([filteredItems[i], filteredItems[i + 1] ?? null]);
        }
        return pairs;
    }, [filteredItems]);

    const inProgressCount = items.filter(i => i.status === TaskAttemptStatus.incomplete).length;

    const handlePressTask = (item: TaskWithStatus) => {
        navigation.navigate('TaskDetails', { taskId: item.task.id });
    };

    return (
        <Theme name="light">
            <YStack flex={1} backgroundColor={colors.background}>
                <YStack backgroundColor={colors.white} paddingTop="$6"
                        paddingBottom="$4" paddingHorizontal="$4" borderBottomColor={colors.border}
                        borderBottomWidth={1} shadowColor="rgba(0,0,0,0.04)" shadowRadius={8}
                        shadowOffset={{ width: 0, height: 2 }}
                >
                    <XStack marginBottom="$1" alignItems="center" justifyContent="space-between">
                        <SizableText size="$8" fontWeight="812" color={colors.primary} letterSpacing={-1}>
                            My Tasks
                        </SizableText>
                        {inProgressCount > 0 && (
                            <XStack backgroundColor="#D1FAE5" paddingHorizontal="$3"
                                    paddingVertical="$1.3" borderRadius="$10" alignItems="center" gap="$1.5"
                            >
                                <Flame size={12} color="#059669" />
                                <Text fontSize={12} fontWeight="700" color="#059669">{inProgressCount}</Text>
                            </XStack>
                        )}
                    </XStack>
                    <Text fontSize={13} color={colors.textSecondary} marginBottom="$3">
                        {items.length} tasks · {inProgressCount} in progress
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

                <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 64 }}>

                    <XStack paddingHorizontal="$4" alignItems="center" justifyContent="space-between" marginBottom="$3">
                        <Text fontSize={12} fontWeight="700" color={colors.textSecondary}
                              textTransform="uppercase" letterSpacing={0.8}>
                            {activeFilter === 'all' ? 'All Tasks' : FILTER_OPTIONS.find(f => f.key === activeFilter)?.label}
                        </Text>
                        <Text fontSize={13} fontWeight="500" color={colors.textSecondary}>
                            {filteredItems.length} shown
                        </Text>
                    </XStack>

                    <YStack paddingHorizontal="$4" gap="$3">
                        {itemPairs.map(([itemA, itemB]) => (
                            <XStack key={itemA.task.id} gap="$3">
                                <CadetAllTaskCard item={itemA} onPress={handlePressTask} />
                                {itemB
                                    ? <CadetAllTaskCard item={itemB} onPress={handlePressTask} />
                                    : <YStack flex={1} />
                                }
                            </XStack>
                        ))}

                        {filteredItems.length === 0 && (
                            <YStack alignItems="center" justifyContent="center" paddingVertical="$10" gap="$2">
                                <Search size={48} color={colors.accent} />
                                <Text fontSize={16} fontWeight="700" color={colors.textSecondary} marginTop="$2">
                                    No tasks found
                                </Text>
                                <Text fontSize={13} color={colors.accent}>Try a different filter</Text>
                            </YStack>
                        )}
                    </YStack>
                </ScrollView>

                <Navbar currentRoute={"Tasks"}/>

            </YStack>
        </Theme>
    );
}

export default TasksPageCadets;