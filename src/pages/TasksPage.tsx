import { useMemo, useState } from "react";
import { Theme } from "@tamagui/web";
import { SizableText, XStack, YStack, Text, ScrollView } from "tamagui";
import { colors } from "@/src/constants/style";
import { Search, Flame } from "@tamagui/lucide-icons";
import CadetTaskFilters from "@/src/components/cadets/tasks/CadetTaskFilters";
import StatsBar from "@/src/components/cadets/tasks/StatsBar";
import CadetAllTaskCard from "@/src/components/cadets/tasks/all-task-page/CadetAllTaskCard";
import useTasksWithStatusForShipType, { TaskWithStatus } from "@/src/hooks/cadets/use-tasks-with-status-for-ship-type";
import getStatusConfig from "@/src/utils/tasks-status";
import { TaskAttemptStatus } from "@/src/models/TaskAttemptStatus";
import LoadingPage from "@/src/pages/LoadingPage";
import {useNavigation} from "@react-navigation/native";
import {CadetMainStackParamList} from "@/src/navigation/CadetMainStack";
import {NativeStackNavigationProp} from "@react-navigation/native-stack";
import Navbar from "@/src/components/Navbar";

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
    const {isLoading, items, filteredItems, itemPairs, filterCounts, inProgressCount,
        activeFilter, activeLabel, searchQuery, setActiveFilter, setSearchQuery,
        handlePressTask, handleClearSearch, isProcessing} = useTasksPage();
    const role = useRole();
    const items = role == Role.cadet ? useTasksWithStatusForShipType() : useHydrographyTasksWithStatus();
    const navigation = useNavigation<NativeStackNavigationProp<CadetMainStackParamList>>();

    if (!items) {
        return <LoadingPage/>
    }

    if (isLoading) {
        return (
            <Theme name="light">
                <YStack flex={1} marginTop={20}>
                    <TasksPageSkeleton />
                    <Navbar currentRoute="Tasks" />
                </YStack>
            </Theme>
        );
    }

    return (
        <Theme name="light">
            <YStack flex={1} marginTop={20} backgroundColor={colors.background}>
                <TaskLoading visible={isProcessing} />

                <YStack backgroundColor={colors.white} paddingTop="$6" paddingBottom="$4"
                        paddingHorizontal="$4" borderBottomColor={colors.border}
                        borderBottomWidth={1} shadowColor="rgba(0,0,0,0.06)"
                        shadowRadius={12} shadowOffset={{ width: 0, height: 3 }}
                >
                    <XStack marginBottom="$1" alignItems="center" justifyContent="space-between">
                        <SizableText size="$9" fontWeight="bold" color={colors.primary}>
                            My Tasks
                        </SizableText>

                        {inProgressCount > 0 && (
                            <XStack backgroundColor="#D1FAE5" paddingHorizontal="$3"
                                    paddingVertical="$1.3" borderRadius="$10"
                                    alignItems="center" gap="$1.5">
                                <Flame size={12} color="#059669" />
                                <Text fontSize={12} fontWeight="700" color="#059669">
                                    {inProgressCount}
                                </Text>
                            </XStack>
                        )}
                    </XStack>

                    <Text fontSize={13} color={colors.textSecondary} marginBottom="$3">
                        {items.length} tasks · {inProgressCount} in progress
                    </Text>

                    <View style={taskSearchStyle.searchContainer}>
                        <Search
                            size={16}
                            color={searchQuery ? colors.primary : colors.accent}
                            style={taskSearchStyle.searchIcon}
                        />
                        <TextInput
                            style={taskSearchStyle.searchInput}
                            placeholder="Search tasks..."
                            placeholderTextColor={colors.accent}
                            value={searchQuery}
                            onChangeText={setSearchQuery}
                            returnKeyType="search"
                            clearButtonMode="never"
                            autoCorrect={false}
                            autoCapitalize="none"
                        />
                        {searchQuery.length > 0 && (
                            <Pressable onPress={handleClearSearch}
                                       hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                                       style={taskSearchStyle.clearButton}>
                                <View style={taskSearchStyle.clearIcon}>
                                    <X size={10} color={colors.white} />
                                </View>
                            </Pressable>
                        )}
                    </View>

                    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                        <XStack paddingBottom="$1" paddingTop="$1">
                            {FILTER_OPTIONS.map((f) => (
                                <CadetTaskFilters
                                    key={f.key}
                                    label={f.label}
                                    active={activeFilter === f.key}
                                    count={filterCounts[f.key]}
                                    onPress={() => setActiveFilter(f.key)}
                                />
                            ))}
                        </XStack>
                    </ScrollView>
                </YStack>

                <ScrollView
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={{ paddingBottom: 64 }}
                    keyboardShouldPersistTaps="handled"
                >
                    <YStack marginTop="$4">
                        <StatsBar tasks={filteredItems} />
                    </YStack>
                <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 64 }}>

                    <XStack paddingHorizontal="$4" alignItems="center"
                            justifyContent="space-between" marginBottom="$3">
                        <Text fontSize={12} fontWeight="700" color={colors.textSecondary}
                              textTransform="uppercase" letterSpacing={0.8}>
                            {searchQuery ? `Results for "${searchQuery}"` : activeLabel}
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
                            <YStack alignItems="center" justifyContent="center"
                                    paddingVertical="$10" gap="$2">
                                <Search size={48} color={colors.accent} />
                                <Text fontSize={16} fontWeight="700"
                                      color={colors.textSecondary} marginTop="$2">
                                    {searchQuery ? "No matching tasks" : "No tasks found"}
                                </Text>
                                <Text fontSize={13} color={colors.accent}>
                                    {searchQuery ? "Try a different search term" : "Try a different filter"}
                                </Text>
                            </YStack>
                        )}
                    </YStack>
                </ScrollView>

                <Navbar currentRoute="Tasks" />
            </YStack>
        </Theme>
    );
}

export default TasksPageCadets;