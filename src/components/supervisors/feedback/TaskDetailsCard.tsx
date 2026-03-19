import {SizableText, View, XStack} from "tamagui";
import {captainFeedbackStyles} from "@/src/constants/captain-feedback.style";
import {colors} from "@/src/constants/style";
import {
    FeedbackDivider,
    FeedbackMetaItem,
    FeedbackStatusBadge
} from "@/src/components/supervisors/feedback/FeedbackPrimitives";
import {CalendarCheck, Hourglass} from "@tamagui/lucide-icons";

interface TaskDetailsCardProps {
    taskName: string | null;
    completedAt: Date | null;
}

function TaskDetailsCard({taskName, completedAt}: TaskDetailsCardProps) {

    if (!taskName || !completedAt) return null;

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
                                {taskName}
                            </SizableText>
                        </XStack>
                    </XStack>

                    <FeedbackStatusBadge
                        label="Awaiting"
                        color={colors.info}
                        bg="rgba(59,130,246,0.10)"
                        icon={<Hourglass size={11} color={colors.info}/>}
                    />
                </XStack>

                <FeedbackDivider/>

                <FeedbackMetaItem
                    icon={<CalendarCheck size={13} color={colors.success}/>}
                    label="Completed"
                    value={completedAt.toLocaleDateString()}
                    valueColor={colors.success}
                />
            </View>
        </View>
    );
}


export default TaskDetailsCard;