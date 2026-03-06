import {SizableText, View, XStack, YStack} from "tamagui";
import {colors} from "@/src/constants/style";

export default function InfoRow({
                     icon,
                     label,
                     value,
                 }: {
    icon: React.ReactNode;
    label: string;
    value: string;
}) {
    return (
        <XStack gap="$3" alignItems="center" paddingVertical="$2">
            <View
                width={36}
                height={36}
                borderRadius="$4"
                backgroundColor={colors.background}
                alignItems="center"
                justifyContent="center"
            >
                {icon}
            </View>
            <YStack flex={1} gap="$0.5">
                <SizableText
                    size="$2"
                    color={colors.secondary}
                    fontWeight="600"
                    textTransform="uppercase"
                    letterSpacing={0.8}
                >
                    {label}
                </SizableText>
                <SizableText size="$4" color={colors.textPrimary} fontWeight="500">
                    {value}
                </SizableText>
            </YStack>
        </XStack>
    );
}