import {useRoute} from "@react-navigation/native";
import {colors} from "@/src/constants/style";
import {ScrollView, SizableText, View} from "tamagui";
import FeedbackForm from "@/src/components/supervisors/feedback/FeedbackForm";
import ResultQRCode from "@/src/components/supervisors/feedback/ResultQRCode";
import TaskDetailsCard from "@/src/components/supervisors/feedback/TaskDetailsCard";
import {ActivityIndicator} from "react-native";
import {captainFeedbackStyles} from "@/src/constants/captain-feedback.style";
import useCaptainFeedback from "@/src/hooks/captain/useCaptainFeedback";

function CaptainFeedbackPage() {
    const route = useRoute();
    const {scannedPayload} = route.params as { scannedPayload: string };

    const {taskName, completedAt, signedResult, isLoading, error, handleSignTask} = useCaptainFeedback(scannedPayload);

    if (isLoading) {
        return (
            <View style={captainFeedbackStyles.loadingContainer}>
                <ActivityIndicator size="large" color={colors.primary}/>
                <SizableText style={captainFeedbackStyles.loadingText}>
                    Loading task details...
                </SizableText>
            </View>
        );
    }

    if (error) {
        return (
            <View style={captainFeedbackStyles.loadingContainer}>
                <SizableText style={{fontSize: 14, color: colors.danger, fontWeight: "600",
                    textAlign: "center", paddingHorizontal: 32, lineHeight: 22}}>
                    {error}
                </SizableText>
            </View>
        );
    }

    return (
        <ScrollView backgroundColor={colors.background} contentContainerStyle={captainFeedbackStyles.scrollContent}>
            <View style={captainFeedbackStyles.pageHeader}>
                <SizableText style={captainFeedbackStyles.pageOverline}>
                    CAPTAIN REVIEW
                </SizableText>
                <SizableText style={captainFeedbackStyles.pageTitle}>
                    Task Assessment
                </SizableText>
            </View>

            <TaskDetailsCard taskName={taskName} completedAt={completedAt}  />

            {!signedResult ? (
                <FeedbackForm onSubmit={handleSignTask}/>
            ) : (
                <ResultQRCode payload={signedResult.payload} isApproved={signedResult.isApproved}
                />
            )}
        </ScrollView>
    );

}

export default CaptainFeedbackPage;