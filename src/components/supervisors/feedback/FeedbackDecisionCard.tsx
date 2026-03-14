import {TouchableOpacity} from "react-native";
import {SizableText, View, YStack} from "tamagui";
import {colors} from "@/src/constants/style";
import {CheckCircle2} from "@tamagui/lucide-icons";
import {captainFeedbackStyles} from "@/src/constants/captain-feedback.style";
import {ReactNode} from "react";

interface DecisionCardProps {
    isSelected: boolean;
    onPress: () => void;
    icon: ReactNode;
    iconBg: string;
    activeColor: string;
    idleBorderColor: string;
    idleBg: string;
    title: string;
    subtitle: string;
}

function FeedbackDecisionCard({isSelected, onPress, icon, iconBg, activeColor, idleBorderColor,
                          idleBg, title, subtitle,}: DecisionCardProps) {
    return (
        <TouchableOpacity style={[captainFeedbackStyles.decisionCard, {alignItems: "center", flexDirection: "row"}
            , {borderColor: idleBorderColor,
            backgroundColor: isSelected ? activeColor : idleBg}]}
                          onPress={onPress}
                          activeOpacity={0.8}
        >
            <View style={[captainFeedbackStyles.decisionIconCircle, {backgroundColor: iconBg}]}>
                {icon}
            </View>
            <YStack gap={2} flex={1}>
                <SizableText style={[captainFeedbackStyles.decisionTitle,
                    {color: isSelected ? colors.white : colors.textPrimary}]}
                >
                    {title}
                </SizableText>
                <SizableText style={[captainFeedbackStyles.decisionSub,
                    {color: isSelected ? "rgba(255,255,255,0.72)" : colors.textMuted}]}
                >
                    {subtitle}
                </SizableText>
            </YStack>
            {isSelected && <CheckCircle2 size={18} color="rgba(255,255,255,0.9)"/>}
        </TouchableOpacity>
    );
}

export default FeedbackDecisionCard;