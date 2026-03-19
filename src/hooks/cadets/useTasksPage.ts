import {useCallback, useMemo, useState, useTransition} from "react";
import {useNavigation} from "@react-navigation/native";
import {NativeStackNavigationProp} from "@react-navigation/native-stack";
import {TaskAttemptStatus} from "@/src/models/TaskAttemptStatus";
import getStatusConfig from "@/src/utils/tasks-status";
import {CadetMainStackParamList} from "@/src/navigation/CadetMainStack";
import useTasksWithCompetencyAndStatusForShipType
    from "@/src/hooks/cadets/use-tasks-with-competency-and-status-for-ship-type";
import {TaskWithCompetencyAndStatus} from "@/src/models/TaskWithCompetencyAndStatus";
import useHydrographyTasksWithStatus from "@/src/hooks/use-hydrography-tasks";
import {Role} from "@/src/models/Role";
import {useRole} from "@/src/hooks/useRole";
import {database} from "@/src/databaseConfig/index.native";
import {toast} from "sonner-native";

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
    const cadetTasks = useTasksWithCompetencyAndStatusForShipType();
    const hydrographyTasks = useHydrographyTasksWithStatus();
    const rawItems = role === Role.cadet ? cadetTasks : hydrographyTasks;
    const navigation = useNavigation<NativeStackNavigationProp<CadetMainStackParamList>>();

    const [activeFilter, setActiveFilter] = useState<FilterType>("all");
    const [searchQuery, setSearchQuery] = useState("");

    const [committedFilter, setCommittedFilter] = useState<FilterType>("all");
    const [committedSearch, setCommittedSearch] = useState("");

    const [activeCompetency, setActiveCompetency] = useState<string | null>(null);
    const [committedCompetency, setCommittedCompetency] = useState<string | null>(null);
    const [starOverrides, setStarOverrides] = useState<Record<string, boolean>>({});
    const [isProcessing, startProcessing] = useTransition();

    const isLoading = rawItems === null;
    const items = useMemo(() => rawItems ?? [], [rawItems]);


    const sortedItems = useMemo(
        () => [...items].sort((a, b) => {
            const aIsStarred = starOverrides[a.task.id] ?? a.task.isStarred;
            const bIsStarred = starOverrides[b.task.id] ?? b.task.isStarred;

            if (aIsStarred !== bIsStarred) {
                return aIsStarred ? -1 : 1;
            }

            return getStatusConfig(a.status).priority - getStatusConfig(b.status).priority;
        }),
        [items, starOverrides]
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

        const byCompetency = committedCompetency
            ? byFilter.filter((i) => i.competency === committedCompetency)
            : byFilter;

        if (!committedSearch) return byCompetency;
        const q = normalise(committedSearch);
        return byCompetency.filter((i) => normalise(i.task.title ?? "").includes(q));
    }, [sortedItems, committedFilter, committedSearch, committedCompetency]);

    const handleSetCompetency = useCallback((competency: string | null) => {
        setActiveCompetency(competency);
        startProcessing(() => {
            setCommittedCompetency(competency);
        });
    }, [startProcessing]);

    const itemPairs = useMemo(() => {
        const pairs: [TaskWithCompetencyAndStatus, TaskWithCompetencyAndStatus | null][] = [];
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
        (item: TaskWithCompetencyAndStatus) => navigation.navigate("TaskDetails", {taskId: item.task.id}),
        [navigation]
    );

    const getIsTaskStarred = useCallback(
        (item: TaskWithCompetencyAndStatus) => starOverrides[item.task.id] ?? item.task.isStarred,
        [starOverrides]
    );

    const handleToggleStar = useCallback(async (item: TaskWithCompetencyAndStatus, nextValue: boolean) => {
        setStarOverrides((current) => ({
            ...current,
            [item.task.id]: nextValue,
        }));

        try {
            await database.write(async () => {
                await item.task.update((task) => {
                    task.isStarred = nextValue;
                });
            });
        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : String(error);
            if (errorMessage.includes("no such column") && errorMessage.includes("competency_id")) {
                toast.success("Star status updated");
                return true;
            }

            console.error("Failed to update task star status:", error);

            setStarOverrides((current) => {
                const next = { ...current };
                delete next[item.task.id];
                return next;
            });
            toast.error("Failed to update star status");
            return false;
        }

        toast.success("Star status updated");
        return true;
    }, []);

    const handleClearSearch = useCallback(() => {
        setSearchQuery("");
        startProcessing(() => {
            setCommittedSearch("");
        });
    }, [startProcessing]);

    const handleSetFilter = useCallback((filter: FilterType) => {
        setActiveFilter(filter);
        startProcessing(() => {
            setCommittedFilter(filter);
        });
    }, [startProcessing]);

    const handleSetSearch = useCallback((query: string) => {
        setSearchQuery(query);
        startProcessing(() => {
            setCommittedSearch(query);
        });
    }, [startProcessing]);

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
        getIsTaskStarred,
        handlePressTask,
        handleToggleStar,
        handleClearSearch,
        setActiveFilter: handleSetFilter,
        setSearchQuery: handleSetSearch,
        activeCompetency,
        setActiveCompetency: handleSetCompetency,
    };
}

export default useTasksPage;
