import {TaskAttemptStatus} from "@/src/models/TaskAttemptStatus";
import {colors} from "@/src/constants/style";
import {Button, Card, ScrollView, SizableText, YStack} from "tamagui";
import {AlertCircle, CheckCircle} from "@tamagui/lucide-icons";
import {CaptainFeedbackQRPayload} from "@/src/models/CaptainFeedbackQRPayload";

interface ScanResultCardProps {
    result: CaptainFeedbackQRPayload,
    onContinue: () => void
}

function ScanResultCard({result, onContinue}: ScanResultCardProps) {
    const isApproved = result.st === TaskAttemptStatus.approved;

    return (

        <ScrollView contentContainerStyle={{flexGrow: 1, justifyContent: 'center', padding: 20}}
                    backgroundColor={colors.background}>
            {/* @ts-expect-error */}
            <YStack animation="bouncy" enterStyle={{opacity: 0, scale: 0.8, y: 20}}
                    opacity={1} scale={1} y={0} alignItems="center" gap="$5">
                {isApproved ? (
                    <>
                        <CheckCircle size={100} color={colors.success} enterStyle={{scale: 0}}/>
                        <SizableText size="$9" fontWeight="bold" color={colors.success} textAlign="center">
                            Task Approved!
                        </SizableText>
                        <SizableText size="$4" color={colors.textSecondary} textAlign="center">
                            Signed by Captain #{result.n}
                        </SizableText>

                        {result.no ? (
                            <Card size="$4" backgroundColor={colors.white} width="100%" marginTop="$4"
                                  padding="$4" borderColor={colors.success} borderWidth={1}>
                                <SizableText size="$3" color={colors.textMuted} marginBottom="$2">
                                    Captain's Feedback:
                                </SizableText>
                                <SizableText size="$5" color={colors.textPrimary}>{result.no}</SizableText>
                            </Card>
                        ) : null}
                    </>
                ) : (
                    <>
                        <AlertCircle size={100} color={colors.warning} enterStyle={{scale: 0}}/>
                        <SizableText size="$9" fontWeight="bold" color={colors.warning} textAlign="center">
                            Needs Redo
                        </SizableText>

                        <Card size="$4" backgroundColor={colors.white} width="100%" marginTop="$4" padding="$4"
                              borderColor={colors.warning} borderWidth={1}>
                            <SizableText size="$3" color={colors.textMuted} marginBottom="$2">
                                Instructions from Captain:
                            </SizableText>
                            <SizableText size="$5" color={colors.textPrimary}>
                                {result.no || "No specific notes provided. Please check with your captain."}
                            </SizableText>
                        </Card>
                    </>
                )}
                <Button size="$4" backgroundColor={colors.primary} onPress={onContinue}>
                    Back to Dashboard
                </Button>
            </YStack>
        </ScrollView>
    )
}

export default ScanResultCard;