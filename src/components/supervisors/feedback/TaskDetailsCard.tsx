import TaskAttempt from "@/src/models/TaskAttempt";
import {SizableText, View, XStack} from "tamagui";
import {colors} from "@/src/constants/style";
import Task from "@/src/models/Task";
import {captainFeedbackStyles} from "@/src/constants/captain-feedback.style";
import {CalendarCheck, CalendarClock, Hourglass, ListChecks, MessageSquare, Star, Tag, Timer}
    from "@tamagui/lucide-icons";
import {FeedbackChip, FeedbackDivider, FeedbackMetaItem, FeedbackStatusBadge}
    from "@/src/components/supervisors/feedback/FeedbackPrimitives";
import useTaskDetails from "@/src/hooks/captain/useTaskDetails";

interface TaskDetailsCardProps {
    task: Task | null;
    attempt: TaskAttempt | null;
}

function TaskDetailsCard({task, attempt}: TaskDetailsCardProps) {
    const details = useTaskDetails(task, attempt);

    if (!details) return null;

    return (
        <View style={[captainFeedbackStyles.outerWrapper, captainFeedbackStyles.card]}>
            <View style={captainFeedbackStyles.accentBar}/>

            <View style={captainFeedbackStyles.cardInner}>

                <XStack justifyContent="space-between" alignItems="flex-start" marginBottom="$3">
                    <XStack flex={1} alignItems="center" gap="$2" paddingRight="$3" flexWrap="wrap">
                        <SizableText style={captainFeedbackStyles.overline}>
                            TASK REVIEW
                        </SizableText>
                        <XStack alignItems="center" gap="$2" flexWrap="wrap">
                            <SizableText size="$6" fontWeight="800" color={colors.textPrimary} lineHeight={28}>
                                {details.title}
                            </SizableText>
                            {details.isStarred && (
                                <Star size={14} color={colors.warning} fill={colors.warning}/>
                            )}
                        </XStack>
                    </XStack>

                    <FeedbackStatusBadge
                        label="Awaiting"
                        color={colors.info}
                        bg="rgba(59,130,246,0.10)"
                        icon={<Hourglass size={11} color={colors.info}/>}
                    />
                </XStack>

                <XStack gap="$2" marginBottom="$3" flexWrap="wrap">
                    <FeedbackChip
                        label={details.category}
                        icon={<Tag size={11} color={colors.primary}/>}
                    />
                    {details.messageCount > 0 && (
                        <FeedbackChip
                            label={`${details.messageCount} ${details.messageCount === 1 ? "note" : "notes"}`}
                            icon={<MessageSquare size={11} color={colors.textMuted}/>}
                            color={colors.textMuted}
                            bg="rgba(148,163,184,0.12)"
                        />
                    )}
                </XStack>

                <FeedbackDivider/>

                <XStack gap="$2" alignItems="flex-start" marginBottom="$4">
                    <ListChecks size={15} color={colors.textMuted} style={captainFeedbackStyles.descIcon}/>
                    <SizableText size="$3" color={colors.textSecondary} lineHeight={20} flex={1}>
                        {details.description}
                    </SizableText>
                </XStack>

                <View style={captainFeedbackStyles.metaGrid}>
                    <XStack>
                        <FeedbackMetaItem
                            icon={<Timer size={13} color={colors.primary}/>}
                            label="Duration"
                            value={details.duration}
                            valueColor={colors.primary}
                        />
                        <View style={captainFeedbackStyles.metaGridDivider}/>
                        <FeedbackMetaItem
                            icon={<CalendarClock size={13} color={colors.textMuted}/>}
                            label="Started"
                            value={details.startedOn}
                        />
                        <View style={captainFeedbackStyles.metaGridDivider}/>
                        <FeedbackMetaItem
                            icon={<CalendarCheck size={13} color={colors.success}/>}
                            label="Completed"
                            value={details.completedOn}
                            valueColor={colors.success}
                        />
                    </XStack>
                </View>
            </View>
        </View>
    );
}


export default TaskDetailsCard;