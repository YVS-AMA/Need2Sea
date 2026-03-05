import {Input, SizableText, View, XStack, YStack} from "tamagui";
import {colors} from "@/src/constants/style";

type LabeledFieldProps = {
    label: string;
    value: string;
    onChangeText: (v: string) => void;
    unit?: string;
    numeric?: boolean;
    placeholder?: string;
};

function LabeledField({ label, value, onChangeText, unit, numeric }: LabeledFieldProps) {
    return (
        <YStack gap="$1">
            <SizableText size="$2" fontWeight="600" color={colors.secondary} letterSpacing={0.5}>
                {label.toUpperCase()}
            </SizableText>
            <XStack alignItems="center" position="relative">
                <Input
                    flex={1}
                    value={value}
                    onChangeText={onChangeText}
                    placeholder={""}
                    keyboardType={numeric ? "decimal-pad" : "default"}
                    paddingRight={unit ? "$10" : "$3"}
                    backgroundColor={colors.white}
                    borderColor={colors.border}
                />
                {unit && (
                    <View
                        position="absolute"
                        right="$3"
                        pointerEvents="none"
                    >
                        <SizableText size="$2" color={colors.secondary} fontWeight="600">
                            {unit}
                        </SizableText>
                    </View>
                )}
            </XStack>
        </YStack>
    );
}

export default LabeledField;