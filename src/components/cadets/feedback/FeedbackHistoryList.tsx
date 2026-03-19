import {PastFeedbackItem} from "@/src/hooks/cadets/useCadetFeedback";
import {ActivityIndicator, View} from "react-native";
import {SizableText} from "tamagui";
import {colors} from "@/src/constants/style";
import {History} from "@tamagui/lucide-icons";
import cadetFeedbackStyle from "@/src/constants/cadet/cadet-feedback.style";

interface FeedbackHistoryListProps {
    items: PastFeedbackItem[];
    isLoading: boolean;
}

function FeedbackHistoryList({ items, isLoading }: FeedbackHistoryListProps) {
    if (items.length === 0 ) {
        console.log("items", items)
        console.log("items", items.length)
    }

    return (
        <>
            <View style={cadetFeedbackStyle.sectionHeader}>
                <SizableText style={cadetFeedbackStyle.sectionTitle}>
                    Past Feedback
                </SizableText>
                {!isLoading && (
                    <SizableText style={cadetFeedbackStyle.sectionCount}>
                        {items.length} {items.length === 1 ? "entry" : "entries"}
                    </SizableText>
                )}
            </View>

            {isLoading ? (
                <View style={{ alignItems: "center", paddingVertical: 24 }}>
                    <ActivityIndicator size="small" color={colors.secondary} />
                </View>
            ) : items.length === 0 ? (
                <View style={cadetFeedbackStyle.emptyState}>
                    <View style={cadetFeedbackStyle.emptyIconRing}>
                        <History size={28} color={colors.textMuted} />
                    </View>
                    <SizableText style={cadetFeedbackStyle.emptyTitle}>
                        No feedback yet
                    </SizableText>
                    <SizableText style={cadetFeedbackStyle.emptyText}>
                        Scanned feedback from your captain will appear here for future reference.
                    </SizableText>
                </View>
            ) : (
                items.map((item) => (
                    <FeedbackHistoryItem key={item.attempt?.id} item={item} />
                ))
            )}
        </>
    );
}

function FeedbackHistoryItem({ item }: { item: PastFeedbackItem }) {
    const isApproved = item.attempt?.status === "approved";
    const accentColor = isApproved ? colors.success : colors.warning;
    const accentBg = isApproved ? `${colors.success}18` : `${colors.warning}18`;

    const taskName = (item.task as any)?.name ?? (item.task as any)?.title ?? "Unknown Task";

    const captain =
        (item.attempt as any)?.signedBy ?? "Captain";

    const date = item.attempt?.signedAt
        ? new Intl.DateTimeFormat("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric",
        }).format(new Date(item.attempt?.signedAt))
        : "";

    const notes = (item.attempt as any)?.supervisorNotes;

    return (
        <View style={cadetFeedbackStyle.historyCard}>
            <View
                style={[cadetFeedbackStyle.historyAccent, { backgroundColor: accentColor },]}
            />
            <View style={cadetFeedbackStyle.historyContent}>
                <View style={cadetFeedbackStyle.historyTop}>
                    <SizableText style={cadetFeedbackStyle.historyTaskName} numberOfLines={2}>
                        {taskName}
                    </SizableText>
                    <View
                        style={[
                            cadetFeedbackStyle.historyBadge,
                            { backgroundColor: accentBg },
                        ]}
                    >
                        <SizableText
                            style={[
                                cadetFeedbackStyle.historyBadgeText,
                                { color: accentColor },
                            ]}
                        >
                            {isApproved ? "Approved" : "Redo"}
                        </SizableText>
                    </View>
                </View>

                <SizableText style={cadetFeedbackStyle.historyMeta}>
                    {captain} - {date}
                </SizableText>

                {notes ? (
                    <SizableText style={cadetFeedbackStyle.historyNotes} numberOfLines={2}>
                        "{notes}"
                    </SizableText>
                ) : null}
            </View>
        </View>
    );
}

export default FeedbackHistoryList;