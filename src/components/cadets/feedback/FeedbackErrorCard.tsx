import {SizableText, View} from "tamagui";
import {TouchableOpacity} from "react-native";
import {AlertCircle, RotateCcw} from "@tamagui/lucide-icons";
import {colors} from "@/src/constants/style";
import cadetFeedbackStyle from "@/src/constants/cadet/cadet-feedback.style";

interface FeedbackErrorCardProps {
    message: string;
    onRetry: () => void;
}

function FeedbackErrorCard({ message, onRetry }: FeedbackErrorCardProps) {
    return (
        <View style={cadetFeedbackStyle.errorCard}>
            <View style={[cadetFeedbackStyle.resultAccentBar, { backgroundColor: colors.danger }]} />
            <View style={cadetFeedbackStyle.errorBody}>
                <View style={cadetFeedbackStyle.errorIconRing}>
                    <AlertCircle size={30} color={colors.danger} />
                </View>
                <SizableText style={cadetFeedbackStyle.errorTitle}>
                    Scan Failed
                </SizableText>
                <SizableText style={cadetFeedbackStyle.errorText}>
                    {message}
                </SizableText>
                <TouchableOpacity
                    style={cadetFeedbackStyle.retryButton}
                    onPress={onRetry}
                    activeOpacity={0.82}
                >
                    <RotateCcw size={18} color={colors.white} />
                    <SizableText style={cadetFeedbackStyle.retryButtonText}>
                        Try Again
                    </SizableText>
                </TouchableOpacity>
            </View>
        </View>
    );
}

export default FeedbackErrorCard;