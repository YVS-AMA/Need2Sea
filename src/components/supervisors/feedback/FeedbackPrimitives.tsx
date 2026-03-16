import {SizableText, View, XStack, YStack} from "tamagui";
import {colors} from "@/src/constants/style";
import {ReactNode} from "react";
import {captainFeedbackStyles} from "@/src/constants/captain-feedback.style";

interface StatusBadgeProps {
    label: string;
    color: string;
    bg: string;
    icon: ReactNode;
}

export function FeedbackStatusBadge({label, color, bg, icon}: StatusBadgeProps) {
    return (
        <View style={[captainFeedbackStyles.badge, {backgroundColor: bg,flexDirection: "row", alignItems: "center"}]}>
            {icon}
            <SizableText style={[captainFeedbackStyles.badgeText, {color}]}>{label}</SizableText>
        </View>
    );
}

interface ChipProps {
    label: string;
    icon: ReactNode;
    color?: string;
    bg?: string;
}

export function FeedbackChip({label, icon, color = colors.primary, bg = "rgba(9,99,126,0.08)"}: ChipProps) {
    return (
        <View style={[captainFeedbackStyles.chip, {backgroundColor: bg, flexDirection: "row", alignItems: "center"}]}>
            {icon}
            <SizableText style={[captainFeedbackStyles.chipText, {color}]}>
                {label}
            </SizableText>
        </View>
    );
}

interface MetaItemProps {
    icon: ReactNode;
    label: string;
    value: string;
    valueColor?: string;
}

export function FeedbackMetaItem({icon, label, value, valueColor = colors.textPrimary}: MetaItemProps) {
    return (
        <YStack gap={4} flex={1}>
            <XStack alignItems="center" gap={5}>
                {icon}
                <SizableText style={captainFeedbackStyles.metaLabel}>
                    {label}
                </SizableText>
            </XStack>
            <SizableText style={[captainFeedbackStyles.metaValue, {color: valueColor}]}>
                {value}
            </SizableText>
        </YStack>
    );
}

interface SectionHeaderProps {
    icon: ReactNode;
    title: string;
    subtitle?: string;
}

export function FeedbackSectionHeader({icon, title, subtitle}: SectionHeaderProps) {
    return (
        <XStack alignItems="center" gap="$3" marginBottom="$4">
            <View style={captainFeedbackStyles.sectionIconWrap}>{icon}</View>
            <YStack gap={2} flex={1}>
                <SizableText style={captainFeedbackStyles.sectionTitle}>{title}</SizableText>
                {subtitle && (
                    <SizableText size="$2" color={colors.textMuted}>
                        {subtitle}
                    </SizableText>
                )}
            </YStack>
        </XStack>
    );
}

export function FeedbackDivider() {
    return <View style={captainFeedbackStyles.divider}/>;
}

