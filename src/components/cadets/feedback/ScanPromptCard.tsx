import cadetFeedbackStyle from "@/src/constants/cadet/cadet-feedback.style";
import {colors} from "@/src/constants/style";
import {SizableText, View} from "tamagui";
import {QrCode, ScanLine} from "@tamagui/lucide-icons";
import {TouchableOpacity} from "react-native";

interface ScanPromptCardProps {
    onScanPress: () => void;
}

function ScanPromptCard({ onScanPress }: ScanPromptCardProps) {
    return (
        <View style={cadetFeedbackStyle.scanCard}>
            <View style={cadetFeedbackStyle.scanCardAccent} />
            <View style={cadetFeedbackStyle.scanCardBody}>
                <View style={cadetFeedbackStyle.scanIconRing}>
                    <QrCode size={36} color={colors.primary} />
                </View>

                <SizableText style={cadetFeedbackStyle.scanTitle}>
                    Scan Feedback QR Code
                </SizableText>
                <SizableText style={cadetFeedbackStyle.scanDescription}>
                    Ask your captain to open the feedback result screen,
                    then point your camera at the QR code to receive your assessment.
                </SizableText>

                <TouchableOpacity
                    style={cadetFeedbackStyle.scanButton}
                    onPress={onScanPress}
                    activeOpacity={0.82}
                >
                    <ScanLine size={20} color={colors.white} />
                    <SizableText style={cadetFeedbackStyle.scanButtonText}>
                        Tap to Scan
                    </SizableText>
                </TouchableOpacity>
            </View>
        </View>
    );
}

export default ScanPromptCard;