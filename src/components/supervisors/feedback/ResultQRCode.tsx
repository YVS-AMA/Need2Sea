import {SizableText, View} from "tamagui";
import {colors} from "@/src/constants/style";
import QRCode from "react-native-qrcode-svg";
import {captainFeedbackStyles} from "@/src/constants/captain-feedback.style";
import {CheckCircle2, Info, RotateCcw, Smartphone} from "@tamagui/lucide-icons";
import {FeedbackDivider, FeedbackStatusBadge} from "@/src/components/supervisors/feedback/FeedbackPrimitives";

interface ResultQRCodeProps {
    payload: string;
    isApproved?: boolean;
}

function ResultQRCode({payload, isApproved = true}: ResultQRCodeProps) {
    const accentColor = isApproved ? colors.success : colors.warning;
    const accentBg = isApproved ? "rgba(5,150,105,0.08)" : "rgba(245,158,11,0.08)";

    return (
        <View style={[captainFeedbackStyles.wrapper, captainFeedbackStyles.card]}>
            <View style={[captainFeedbackStyles.accentBar, {backgroundColor: accentColor}]}/>

            <View style={captainFeedbackStyles.qrCenteredContent}>

                <FeedbackStatusBadge label={isApproved ? "Task Approved" : "Redo Requested"} color={accentColor}
                    bg={accentBg}
                    icon={
                        isApproved
                            ? <CheckCircle2 size={14} color={accentColor}/>
                            : <RotateCcw size={14} color={accentColor}/>
                    }
                />

                <SizableText style={[captainFeedbackStyles.qrTitle, {marginTop: 16}]}>
                    Signature Complete
                </SizableText>
                <SizableText size="$3" color={colors.textSecondary} textAlign="center" style={captainFeedbackStyles.qrSubtitle}>
                    The student needs to scan the code to receive feedback.
                </SizableText>

                <View style={captainFeedbackStyles.qrOuter}>
                    <View style={captainFeedbackStyles.qrInner}>
                        <QRCode value={payload} size={190} color={colors.textPrimary} backgroundColor={colors.white}
                        />
                    </View>
                </View>

                <View style={[captainFeedbackStyles.scanHint, {backgroundColor: accentBg, flexDirection: "row",
                    alignItems: "center"}]}>
                    <Smartphone size={16} color={accentColor}/>
                    <SizableText size="$2" color={colors.textSecondary} style={captainFeedbackStyles.scanHintText}>
                        Open the student app and tap{" "}
                        <SizableText size="$2" fontWeight="700" color={colors.textPrimary}>
                            Scan Result
                        </SizableText>
                    </SizableText>
                </View>

                <FeedbackDivider/>

                <View style={[captainFeedbackStyles.hintRow, {flexDirection: "row", alignItems: "flex-start"}]}>
                    <Info size={14} color={colors.textMuted} style={captainFeedbackStyles.hintIconTop}/>
                    <SizableText size="$2" color={colors.textMuted} style={captainFeedbackStyles.hintText}>
                        The student's app updates automatically once the code is scanned. No internet required.
                    </SizableText>
                </View>
            </View>
        </View>
    );

}

export default ResultQRCode;