import {Card, XStack, YStack, Text} from "tamagui";
import {colors} from "@/src/constants/style";
import {IconProps} from "@tamagui/helpers-icon";
import {ChevronRight, Clock} from "@tamagui/lucide-icons";
import {FC} from "react";


interface CertificateCardProps {
    title: string;
    hours: string | number;
    Icon: FC<IconProps>;
    onPress: () => void;
}

function CertificateCard({title, hours, Icon, onPress}: CertificateCardProps) {
    return(
        <Card elevation="$2" padding="$1" marginVertical="$2" borderRadius={18}
              onPress={onPress} pressStyle={{ scale: 0.97, opacity: 0.9 }} backgroundColor={colors.white}
              borderWidth={1} borderColor={colors.border}
        >
            <XStack alignItems="center" justifyContent="space-between" padding="$4">
                <XStack alignItems="center" gap="$4" flex={1}>
                    <YStack backgroundColor={colors.background} borderRadius={14}
                            padding="$3" alignItems="center" justifyContent="center"
                    >
                        <Icon size={22} color={colors.primary} />
                    </YStack>
                    <YStack gap="$1" flex={1}>
                        <Text color={colors.textPrimary} fontSize={16}
                              fontWeight="700"
                              lineHeight={20}
                        >
                            {title}
                        </Text>

                        <XStack alignItems="center" gap="$1.5">
                            <Clock size={12} color={colors.textSecondary} />
                            <Text color={colors.textSecondary} fontSize={13} fontWeight="600">
                                {hours} Hours Logged
                            </Text>
                        </XStack>
                    </YStack>
                </XStack>
                <ChevronRight size={20} color={colors.textMuted} />
            </XStack>
        </Card>
    )
}


export default CertificateCard;