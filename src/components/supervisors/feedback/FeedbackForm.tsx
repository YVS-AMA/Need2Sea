import {useState} from "react";
import {SizableText, TextArea, View, XStack, YStack} from "tamagui";
import {colors} from "@/src/constants/style";
import {TouchableOpacity} from "react-native";
import {captainFeedbackStyles} from "@/src/constants/captain-feedback.style";
import {CheckCircle2, ChevronRight, ClipboardCheck, PenLine, RotateCcw} from "@tamagui/lucide-icons";
import {FeedbackDivider, FeedbackSectionHeader} from "@/src/components/supervisors/feedback/FeedbackPrimitives";
import FeedbackDecisionCard from "@/src/components/supervisors/feedback/FeedbackDecisionCard";

interface FeedbackFormProps {
    onSubmit: (notes: string, isApproved: boolean) => void
}

type Decision = 'approve' | 'redo' | null;

function FeedbackForm({onSubmit}: FeedbackFormProps) {
    const [notes, setNotes] = useState("");
    const [decision, setDecision] = useState<Decision>(null);
    const [isFocused, setIsFocused] = useState(false);

    const canSubmit = decision !== null;

    const handleSubmit = () => {
        if (!canSubmit) return;
        onSubmit(notes, decision === "approve");
    };

    return (
        <View style={[captainFeedbackStyles.wrapper, captainFeedbackStyles.card]}>

            <FeedbackSectionHeader icon={<ClipboardCheck size={18} color={colors.primary}/>}
                                   title="Supervisor Feedback" subtitle="Your feedback is send to the student."
            />

            <FeedbackDivider/>

            <SizableText style={[captainFeedbackStyles.fieldLabel, captainFeedbackStyles.fieldGap]}>
                Feedback
            </SizableText>

            <YStack gap="$3" marginBottom="$5">
                <FeedbackDecisionCard isSelected={decision === "redo"} onPress={() => setDecision("redo")}
                                      icon={
                                          <RotateCcw
                                              size={18}
                                              color={decision === "redo" ? colors.white : colors.warning}
                                          />
                                      }
                                      iconBg={decision === "redo" ? "rgba(255,255,255,0.22)" : "rgba(245,158,11,0.12)"}
                                      activeColor={colors.warning}
                                      idleBorderColor={colors.warning}
                                      idleBg="rgba(245,158,11,0.05)"
                                      title="Needs Redo"
                                      subtitle="Task does not meet requirements"
                />
                <FeedbackDecisionCard
                    isSelected={decision === "approve"}
                    onPress={() => setDecision("approve")}
                    icon={
                        <CheckCircle2
                            size={18}
                            color={decision === "approve" ? colors.white : colors.success}
                        />
                    }
                    iconBg={decision === "approve" ? "rgba(255,255,255,0.22)" : "rgba(5,150,105,0.12)"}
                    activeColor={colors.success}
                    idleBorderColor={colors.success}
                    idleBg="rgba(5,150,105,0.05)"
                    title="Approve & Sign"
                    subtitle="Task completed, mark as approved"
                />
            </YStack>

            <YStack gap="$2" marginBottom="$6">
                <XStack justifyContent="space-between" alignItems="center" marginBottom="$1">
                    <XStack alignItems="center" gap="$2">
                        <PenLine size={12} color={colors.textMuted}/>
                        <SizableText style={captainFeedbackStyles.fieldLabel}>
                            NOTES
                        </SizableText>
                    </XStack>
                    {notes.length > 0 && (
                        <SizableText size="$1" color={colors.accent} style={captainFeedbackStyles.charCount}>
                            {notes.length} chars
                        </SizableText>
                    )}
                </XStack>

                <TextArea
                    size="$4"
                    backgroundColor={isFocused ? colors.white : colors.background}
                    borderColor={
                        isFocused ? colors.primary
                            : notes.length > 0 ? colors.accent
                                : colors.border
                    }
                    borderWidth={1.5}
                    placeholder="Feedback for the student, what areas to improve…"
                    onChangeText={setNotes}
                    value={notes}
                    color={colors.textPrimary}
                    minHeight={140}
                    borderRadius={12}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    textAlignVertical="top"
                    paddingTop="$3"
                    paddingHorizontal="$3"
                    style={captainFeedbackStyles.textArea}
                />
            </YStack>

            <TouchableOpacity
                style={[captainFeedbackStyles.submitBtn, decision === "approve" && captainFeedbackStyles.submitApprove,
                    decision === "redo" && captainFeedbackStyles.submitRedo,
                    !canSubmit && captainFeedbackStyles.submitDisabled,]}
                onPress={handleSubmit}
                disabled={!canSubmit}
                activeOpacity={0.85}
            >
                <View style={{flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 10}}>
                    <View style={captainFeedbackStyles.submitIconWrap}>
                        {decision === "approve" && <CheckCircle2 size={20} color={colors.white}/>}
                        {decision === "redo" && <RotateCcw size={20} color={colors.white}/>}
                        {!decision && <ChevronRight size={20} color="rgba(255,255,255,0.45)"/>}
                    </View>
                    <SizableText style={[
                        captainFeedbackStyles.submitLabel,
                        !canSubmit && {color: "rgba(255,255,255,0.45)"},
                    ]}>
                        {decision === "approve"
                            ? "Approve & Sign Task"
                            : decision === "redo"
                                ? "Send Back for Redo"
                                : "Select a Decision Above"}
                    </SizableText>
                </View>
            </TouchableOpacity>
        </View>
    );
}

export default FeedbackForm;