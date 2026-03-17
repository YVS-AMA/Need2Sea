import { XStack, YStack, Text } from "tamagui";
import { colors } from "@/src/constants/style";
import { TaskAttemptStatus } from "@/src/models/TaskAttemptStatus";
import {TaskWithCompetencyAndStatus} from "@/src/models/TaskWithCompetencyAndStatus";

interface StatsBarProps {
    tasks?: TaskWithCompetencyAndStatus[];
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

    const totalTasks = tasks.length;
    const inProgress = tasks.filter(t => t.status === TaskAttemptStatus.incomplete).length;
    const awaiting   = tasks.filter(t => t.status === TaskAttemptStatus.completed).length;
    const approved   = tasks.filter(t => t.status === TaskAttemptStatus.approved).length;


    return (
        <XStack backgroundColor={colors.white} borderRadius="$5" padding="$4" marginHorizontal="$4" marginBottom="$3"
                borderColor={colors.border} borderWidth={1} shadowColor="rgba(0,0,0,0.06)"
                shadowRadius={8} shadowOffset={{width: 0, height: 2}}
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