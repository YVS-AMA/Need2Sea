import {Card, XStack, YStack, Text} from "tamagui";
import {colors} from "@/src/constants/style";
import {IconProps} from "@tamagui/helpers-icon";
import {ChevronRightCircle, Clock} from "@tamagui/lucide-icons";
import {FC} from "react";


interface CertificateCardProps {
    title: string;
    hours: number;
    Icon: FC<IconProps>;
    onPress: () => void;
}

function CertificateCard({title, hours, Icon, onPress}: CertificateCardProps) {
    return(
        <Card elevation="$2" padding="$3" size="$4" marginVertical="$2" borderRadius={16} onPress={onPress}
              pressStyle={{ scale: 0.98, opacity: 0.9 }} backgroundColor={colors.white} borderColor={colors.textMuted}
        >
            <XStack alignItems="center" justifyContent="space-between" padding="$4">
                <XStack alignItems="center" gap="$4">
                    <YStack backgroundColor={colors.background} borderRadius={12} padding="$3">
                        <Icon size={24} color={colors.primary}/>
                    </YStack>
                    <YStack gap="$1">
                        <Text color={colors.textPrimary} fontSize={16} fontWeight="825">
                            {title}
                        </Text>
                        <XStack alignItems="center" gap="$1.5">
                            <Clock size={14} color={colors.textSecondary}/>
                            <Text color={colors.textSecondary} fontSize={13} fontWeight="670">
                                Hours steered: {hours} hours
                            </Text>
                        </XStack>
                    </YStack>
                </XStack>
                <ChevronRightCircle size={16} color={colors.textMuted} style={{ transform: [{ rotate: '90deg' }] }} />
            </XStack>
        </Card>
    )
}


export default CertificateCard;