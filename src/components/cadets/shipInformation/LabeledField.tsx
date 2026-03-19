import { Input, SizableText, TextArea, View, XStack, YStack } from "tamagui";
import { colors } from "@/src/constants/style";

type LabeledFieldProps = {
    label: string;
    subtitle?: string;
    value: string;
    onChangeText: (v: string) => void;
    unit?: string;
    numeric?: boolean;
    placeholder?: string;
    multiline?: boolean;
};

function LabeledField({ label, subtitle, value, onChangeText, unit, numeric, placeholder, multiline }: LabeledFieldProps) {
    return (
        <YStack gap="$1">
            <YStack gap="$0.5">
                <SizableText size="$2" fontWeight="600" color={colors.secondary} letterSpacing={0.5}>
                    {label.toUpperCase()}
                </SizableText>
                {subtitle && (
                    <SizableText size="$2" color={colors.secondary} opacity={0.7}>
                        {subtitle}
                    </SizableText>
                )}
            </YStack>

            {multiline ? (
                <TextArea
                    value={value}
                    onChangeText={onChangeText}
                    placeholder={placeholder ?? ""}
                    backgroundColor={colors.white}
                    borderColor={colors.border}
                    height={100}
                    paddingVertical="$3"
                    paddingHorizontal="$3"
                    textAlignVertical="top"
                />
            ) : (
                <XStack alignItems="center" position="relative">
                    <Input
                        flex={1}
                        value={value}
                        onChangeText={onChangeText}
                        placeholder={placeholder ?? ""}
                        keyboardType={numeric ? "decimal-pad" : "default"}
                        paddingRight={unit ? "$10" : "$3"}
                        backgroundColor={colors.white}
                        borderColor={colors.border}
                    />
                    {unit && (
                        <View position="absolute" right="$3" pointerEvents="none">
                            <SizableText size="$2" color={colors.secondary} fontWeight="600">
                                {unit}
                            </SizableText>
                        </View>
                    )}
                </XStack>
            )}
        </YStack>
    );
}

export default LabeledField;