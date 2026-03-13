import TaskAttempt from "@/src/models/TaskAttempt";
import {Card, SizableText, XStack, YStack} from "tamagui";
import {colors} from "@/src/constants/style";
import Task from "@/src/models/Task";

interface TaskDetailsCardProps {
    task: Task | null,
    attempts: TaskAttempt | null
}

function TaskDetailsCard({task, attempts}: TaskDetailsCardProps) {
    if (!task || !attempts) return null;

    return (
        <Card size="$4" backgroundColor={colors.white} borderColor={colors.border}>
            <Card.Header>
                <SizableText  size="$4" fontWeight="bold" color={colors.primary}>
                    {task.title}
                </SizableText>
                <SizableText size="$3" color={colors.textSecondary}>
                    Category: {task.category}
                </SizableText>
            </Card.Header>
            <YStack padding="$4" paddingTop={0} gap="$2">
                <SizableText size="$4" color={colors.textPrimary}>
                    {task.description}
                </SizableText>
                <XStack justifyContent="space-between" marginTop="$2">
                    <SizableText size="$3" color={colors.textMuted}>
                        Duration: {attempts.durationInHours.toFixed(1)} hrs
                    </SizableText>
                    <SizableText size="$3" color={colors.info}>
                        Awaiting Approval
                    </SizableText>
                </XStack>
            </YStack>
        </Card>
    )
}

export default TaskDetailsCard;