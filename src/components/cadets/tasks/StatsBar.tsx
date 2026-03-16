import { useEffect, useState } from "react";
import { XStack, YStack, Text } from "tamagui";
import { colors } from "@/src/constants/style";
import { database } from "@/src/databaseConfig/index.native";
import TaskShipType from "@/src/models/TaskShipType";
import { getSelectedShipTypeId } from "@/src/storage/shipType";
import { TaskWithStatus } from "@/src/hooks/cadets/use-tasks-with-status-for-ship-type";
import { TaskAttemptStatus } from "@/src/models/TaskAttemptStatus";

interface StatsBarProps {
    tasks?: TaskWithStatus[];
}

function StatItem({ value, label, color }: { value: number; label: string; color: string }) {
    return (
        <YStack flex={1} alignItems="center">
            <Text fontSize={22} fontWeight="800" color={color} letterSpacing={-0.5}>{value}</Text>
            <Text fontSize={11} fontWeight="500" color={colors.textSecondary} marginTop={2}>{label}</Text>
        </YStack>
    );
}

function StatDivider() {
    return <XStack width={1} height={1} backgroundColor={colors.border} marginVertical={1} />;
}

function StatsBar({ tasks = [] }: StatsBarProps) {
    const [totalTasks, setTotalTasks] = useState(tasks.length);

    useEffect(() => {
        let isMounted = true;

        async function loadTotalTasks() {
            try {
                const [allTasksCount, selectedShipTypeId, taskShipTypeLinks] = await Promise.all([
                    database.collections.get('tasks').query().fetchCount(),
                    getSelectedShipTypeId(),
                    database.collections.get<TaskShipType>('task_ship_types').query().fetch(),
                ]);

                const links = taskShipTypeLinks ?? [];
                const linkedTaskIds = new Set(links.map(link => link.taskId));
                const generalTasksCount = allTasksCount - linkedTaskIds.size;
                const selectedShipTypeTaskIds = selectedShipTypeId
                    ? new Set(links.filter(link => link.shipTypeId === selectedShipTypeId).map(link => link.taskId))
                    : new Set<string>();

                if (isMounted) setTotalTasks(generalTasksCount + selectedShipTypeTaskIds.size);
            } catch (error) {
                console.error('StatsBar error:', JSON.stringify(error), error);
                if (isMounted) setTotalTasks(0);
            }
        }

        loadTotalTasks();
        return () => { isMounted = false; };
    }, [tasks.length]);

    const inProgress = tasks.filter(t => t.status === TaskAttemptStatus.incomplete).length;
    const awaiting   = tasks.filter(t => t.status === TaskAttemptStatus.completed).length;
    const approved   = tasks.filter(t => t.status === TaskAttemptStatus.approved).length;


    return (
        <XStack backgroundColor={colors.white} borderRadius="$5" padding="$4"
                marginHorizontal="$4" marginBottom="$3" borderColor={colors.border}
                borderWidth={1} shadowColor="rgba(0,0,0,0.06)" shadowRadius={8}
                shadowOffset={{ width: 0, height: 2 }}
        >
            <StatItem value={totalTasks} label="Total"   color={colors.primary} />
            <StatDivider />
            <StatItem value={inProgress} label="Active"  color="#059669" />
            <StatDivider />
            <StatItem value={awaiting}   label="Pending" color="#D97706" />
            <StatDivider />
            <StatItem value={approved}   label="Done"    color="#2563EB" />
        </XStack>
    );
}

export default StatsBar;