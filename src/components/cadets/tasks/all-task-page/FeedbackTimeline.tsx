import {View} from "react-native";
import {SizableText} from "tamagui";
import {CheckCircle, Clock, History, RotateCcw} from "@tamagui/lucide-icons";
import {colors} from "@/src/constants/style";
import TaskAttempt from "@/src/models/TaskAttempt";
import {TaskAttemptStatus} from "@/src/models/TaskAttemptStatus";
import {formatDate, getAttemptStyle} from "@/src/hooks/cadets/useFeedbackAttempts";
import cadetFeedbackStyle from "@/src/constants/cadet/cadet-feedback.style";

interface TaskFeedbackListProps {
    attempts: TaskAttempt[];
}

function TaskFeedbackList({attempts}: TaskFeedbackListProps) {
    return (
        <>
            <View style={cadetFeedbackStyle.sectionHeader}>
                <SizableText style={cadetFeedbackStyle.sectionTitle}>Past Feedback</SizableText>
                <SizableText style={cadetFeedbackStyle.sectionCount2}>
                    {attempts.length} {attempts.length === 1 ? "entry" : "entries"}
                </SizableText>
            </View>

            {attempts.length === 0 ? (
                <View style={cadetFeedbackStyle.emptyState}>
                    <View style={cadetFeedbackStyle.emptyIconRing2}>
                        <History size={28} color={colors.textMuted}/>
                    </View>
                    <SizableText style={cadetFeedbackStyle.emptyTitle}>No feedback yet</SizableText>
                    <SizableText style={cadetFeedbackStyle.emptyText}>
                        Supervisor feedback will appear here after each sign-off.
                    </SizableText>
                </View>
            ) : (
                attempts.map((attempt) => (
                    <TaskFeedbackItem key={attempt.id} attempt={attempt}/>
                ))
            )}
        </>
    );
}

function TaskFeedbackItem({attempt}: { attempt: TaskAttempt }) {
    const style = getAttemptStyle(attempt.status);
    const isApproved = attempt.status === TaskAttemptStatus.approved;
    const captain = attempt.signedBy ?? "Captain";
    const date = formatDate(attempt.completedAt);
    const notes = attempt.supervisorNotes;

    const Icon = isApproved ? CheckCircle : attempt.status === TaskAttemptStatus.redo ? RotateCcw : Clock;

    return (
        <View style={cadetFeedbackStyle.card}>
            <View style={[cadetFeedbackStyle.accent, {backgroundColor: style.accentColor}]}/>
            <View style={cadetFeedbackStyle.content}>
                <View style={cadetFeedbackStyle.top}>
                    <SizableText style={cadetFeedbackStyle.captainName}>{captain}</SizableText>
                    <View style={[cadetFeedbackStyle.badge, {backgroundColor: style.badgeBg}]}>
                        <Icon size={11} color={style.accentColor}/>
                        <SizableText style={[cadetFeedbackStyle.badgeText, {color: style.badgeText}]}>
                            {style.label}
                        </SizableText>
                    </View>
                </View>
                <SizableText style={cadetFeedbackStyle.date}>{date}</SizableText>
                {notes ? (
                    <SizableText style={cadetFeedbackStyle.notes}>"{notes}"</SizableText>
                ) : null}
            </View>
        </View>
    );
}

export default TaskFeedbackList;