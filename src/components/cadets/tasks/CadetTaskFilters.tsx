import {Pressable} from "react-native";
import {XStack, Text} from "tamagui";
import {colors} from "@/src/constants/style";

interface CadetTaskFilterProps {
    label: string;
    active: boolean;
    count: number;
    onPress: () => void;
}

function CadetTaskFilters ({label, active, count, onPress} : CadetTaskFilterProps) {
    return (
        <Pressable onPress={onPress}>
            <XStack backgroundColor={active ? colors.primary : colors.white}
                    borderColor={active ? colors.primary : colors.border}
                    borderWidth={1}  paddingHorizontal="$3" marginRight="$2"
                    borderRadius="$10" alignItems="center" gap="$1.5"
                    shadowColor={active ? colors.primary : 'transparent'}
                    shadowRadius={active ? 6 : 0}
                    shadowOffset={{ width: 0, height: 2 }}
                    shadowOpacity={active ? 0.25 : 0}
            >
                <Text fontSize={13}
                      fontWeight="600"
                      color={active ? colors.white : colors.textSecondary}>
                    {label}
                </Text>
                <XStack
                    backgroundColor={active ? 'rgba(255,255,255,0.25)' : colors.background}
                    borderRadius="$10" paddingHorizontal="$1.5"  paddingVertical="$0.5"
                >
                    <Text fontSize={11} fontWeight="700" color={active ? colors.white : colors.textSecondary}>
                        {count}
                    </Text>
                </XStack>
            </XStack>
        </Pressable>
    )
}

export default CadetTaskFilters;