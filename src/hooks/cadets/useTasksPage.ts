import {useCallback, useMemo, useState} from "react";
import {useNavigation} from "@react-navigation/native";
import {NativeStackNavigationProp} from "@react-navigation/native-stack";
import {TaskAttemptStatus} from "@/src/models/TaskAttemptStatus";
import useTasksWithStatusForShipType from "@/src/hooks/cadets/use-tasks-with-status-for-ship-type";
import getStatusConfig from "@/src/utils/tasks-status";
import {CadetMainStackParamList} from "@/src/navigation/CadetMainStack";
import { useRole } from "../useRole";
import useHydrographyTasksWithStatus from "@/src/hooks/use-hydrography-tasks";
import {Role} from "@/src/models/Role";
import {TaskWithStatus} from "@/src/models/TaskWithStatus";

export type FilterType = 'all' | 'incomplete' | 'completed' | 'approved' | 'redo' | 'undone';

export const FILTER_OPTIONS: { key: FilterType; label: string }[] = [
    {key: 'all', label: 'All Tasks'},
    {key: 'completed', label: 'Awaiting'},
    {key: 'approved', label: 'Approved'},
    {key: 'redo', label: 'Redo'},
    {key: 'undone', label: 'Undone'},
];

function statusKey(status: TaskAttemptStatus | null): FilterType {
    if (status === null) return "undone";
    return TaskAttemptStatus[status] as FilterType;
}

function normalise(str: string): string {
    return str.toLowerCase().trim();
}

function useTasksPage() {
    const role = useRole();
    const rawItems = role == Role.cadet ? useTasksWithStatusForShipType() : useHydrographyTasksWithStatus();
    const navigation = useNavigation<NativeStackNavigationProp<CadetMainStackParamList>>();

    const [activeFilter, setActiveFilter] = useState<FilterType>("all");
    const [searchQuery, setSearchQuery] = useState("");
    const [isProcessing, setIsProcessing] = useState(false);

    const [committedFilter, setCommittedFilter] = useState<FilterType>("all");
    const [committedSearch, setCommittedSearch] = useState("");

    const isLoading = rawItems === null;
    const items = rawItems ?? [];


    const sortedItems = useMemo(
        () => [...items].sort((a, b) =>
            getStatusConfig(a.status).priority - getStatusConfig(b.status).priority
        ),
        [items]
    );

    const filterCounts = useMemo(() => {
        const counts: Record<FilterType, number> = {
            all: items.length, incomplete: 0,
            completed: 0, approved: 0, redo: 0, undone: 0,
        };
        items.forEach(({status}) => {
            counts[statusKey(status)]++;
        });
        return counts;
    }, [items]);

    const filteredItems = useMemo(() => {
        const byFilter = committedFilter === "all"
            ? sortedItems
            : sortedItems.filter((i) => statusKey(i.status) === committedFilter);

        if (!committedSearch) return byFilter;
        const q = normalise(committedSearch);
        return byFilter.filter((i) => normalise(i.task.title ?? "").includes(q));
    }, [sortedItems, committedFilter, committedSearch]);

    const itemPairs = useMemo(() => {
        const pairs: [TaskWithStatus, TaskWithStatus | null][] = [];
        for (let i = 0; i < filteredItems.length; i += 2) {
            pairs.push([filteredItems[i], filteredItems[i + 1] ?? null]);
        }
        return pairs;
    }, [filteredItems]);

    const inProgressCount = useMemo(
        () => items.filter((i) => i.status === TaskAttemptStatus.incomplete).length,
        [items]
    );

    const activeLabel = activeFilter === "all" ? "All Tasks"
        : FILTER_OPTIONS.find((f) => f.key === activeFilter)?.label ?? "";

    const handlePressTask = useCallback(
        (item: TaskWithStatus) => navigation.navigate("TaskDetails", {taskId: item.task.id}),
        [navigation]
    );

    const handleClearSearch = useCallback(() => {
        setSearchQuery("");
        setIsProcessing(true);
        setTimeout(() => {
            setCommittedSearch("");
            setIsProcessing(false);
        }, 0);
    }, []);

    const handleSetFilter = useCallback((filter: FilterType) => {
        setActiveFilter(filter);
        setIsProcessing(true);
        setTimeout(() => {
            setCommittedFilter(filter);
            setIsProcessing(false);
        }, 0);
    }, []);

    const handleSetSearch = useCallback((query: string) => {
        setSearchQuery(query);
        setIsProcessing(true);
        setTimeout(() => {
            setCommittedSearch(query);
            setIsProcessing(false);
        }, 0);
    }, []);

    return {
        isLoading,
        isProcessing,
        items,
        filteredItems,
        itemPairs,
        filterCounts,
        inProgressCount,
        activeFilter,
        activeLabel,
        searchQuery,
        handlePressTask,
        handleClearSearch,
        setActiveFilter: handleSetFilter,
        setSearchQuery: handleSetSearch,
    };
}

export default useTasksPage;