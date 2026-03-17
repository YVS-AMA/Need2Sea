import { colors } from "@/src/constants/style";
import { FeedbackResult } from "@/src/hooks/cadets/useCadetFeedback";
import {SizableText, View} from "tamagui";
import cadetFeedbackStyle from "@/src/constants/cadet/cadet-feedback.style";
import {BookOpen, CheckCircle2, Clock, Info, MessageSquare, RotateCcw, ScanLine, User} from "@tamagui/lucide-icons";
import {TouchableOpacity} from "react-native";

interface FeedbackResultCardProps {
    result: FeedbackResult;
    onScanAgain: () => void;
}

function FeedbackResultCard({ result, onScanAgain }: FeedbackResultCardProps) {
    const isApproved = result.isApproved;
    const accentColor = isApproved ? colors.success : colors.warning;
    const accentBg = isApproved ? `${colors.success}12` : `${colors.warning}12`;

    const formattedDate = result.signedAt
        ? new Intl.DateTimeFormat("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
        }).format(result.signedAt)
        : "—";

    return (
        <View style={cadetFeedbackStyle.resultCard}>
            <View style={[cadetFeedbackStyle.resultAccentBar, { backgroundColor: accentColor }]}/>
            <View style={cadetFeedbackStyle.resultBody}>
                <View style={[cadetFeedbackStyle.resultIconRing, { backgroundColor: accentBg }]}>
                    {isApproved ? (
                        <CheckCircle2 size={30} color={accentColor} />
                    ) : (
                        <RotateCcw size={30} color={accentColor} />
                    )}
                </View>

                <SizableText style={cadetFeedbackStyle.resultTitle}>
                    {isApproved ? "Task Approved!" : "Redo Requested"}
                </SizableText>
                <SizableText style={cadetFeedbackStyle.resultSubtitle}>
                    {isApproved
                        ? "The captain has signed off on this task. Well done!"
                        : "The captain has reviewed the task and requested a redo."}
                </SizableText>

                {result.alreadySaved && (
                    <View style={cadetFeedbackStyle.alreadySavedBadge}>
                        <Info size={12} color={colors.info} />
                        <SizableText style={cadetFeedbackStyle.alreadySavedText}>
                            Already saved previously
                        </SizableText>
                    </View>
                )}

                <View style={cadetFeedbackStyle.divider} />

                {result.task && (
                    <View style={cadetFeedbackStyle.metaRow}>
                        <View style={cadetFeedbackStyle.metaIconWrap}>
                            <BookOpen size={16} color={colors.secondary} />
                        </View>
                        <View style={{ flex: 1 }}>
                            <SizableText style={cadetFeedbackStyle.metaLabel}>
                                Task
                            </SizableText>
                            <SizableText style={cadetFeedbackStyle.metaValue} numberOfLines={2}>
                                {(result.task as any).name ?? (result.task as any).title ?? "Task"}
                            </SizableText>
                        </View>
                    </View>
                )}

                <View style={cadetFeedbackStyle.metaRow}>
                    <View style={cadetFeedbackStyle.metaIconWrap}>
                        <User size={16} color={colors.secondary} />
                    </View>
                    <View style={{ flex: 1 }}>
                        <SizableText style={cadetFeedbackStyle.metaLabel}>
                            Reviewed by
                        </SizableText>
                        <SizableText style={cadetFeedbackStyle.metaValue}>
                            {result.signedBy}
                        </SizableText>
                    </View>
                </View>

                <View style={cadetFeedbackStyle.metaRow}>
                    <View style={cadetFeedbackStyle.metaIconWrap}>
                        <Clock size={16} color={colors.secondary} />
                    </View>
                    <View style={{ flex: 1 }}>
                        <SizableText style={cadetFeedbackStyle.metaLabel}>
                            Reviewed at
                        </SizableText>
                        <SizableText style={cadetFeedbackStyle.metaValue}>
                            {formattedDate}
                        </SizableText>
                    </View>
                </View>

                {result.supervisorNotes ? (
                    <>
                        <View style={cadetFeedbackStyle.divider} />
                        <View style={cadetFeedbackStyle.metaRow}>
                            <View style={cadetFeedbackStyle.metaIconWrap}>
                                <MessageSquare size={16} color={colors.secondary} />
                            </View>
                            <SizableText style={cadetFeedbackStyle.metaLabel}>
                                Captain's Notes
                            </SizableText>
                        </View>
                        <View style={cadetFeedbackStyle.notesBox}>
                            <SizableText style={cadetFeedbackStyle.notesText}>
                                {result.supervisorNotes}
                            </SizableText>
                        </View>
                    </>
                ) : null}

                <View style={cadetFeedbackStyle.divider} />

                <TouchableOpacity style={cadetFeedbackStyle.scanAgainButton} onPress={onScanAgain} activeOpacity={0.8}>
                    <ScanLine size={18} color={colors.primary} />
                    <SizableText style={cadetFeedbackStyle.scanAgainText}>
                        Scan Another Code
                    </SizableText>
                </TouchableOpacity>
            </View>
        </View>
    );
}

export default FeedbackResultCard;