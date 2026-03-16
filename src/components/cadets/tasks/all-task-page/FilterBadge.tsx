import { XStack, Text } from "tamagui";
import { colors } from "@/src/constants/style";

interface FilterBadgeProps {
    count: number;
    active: boolean;
}

function FilterBadge({ count, active }: FilterBadgeProps) {
    return (
        <XStack backgroundColor={active ? "rgba(255,255,255,0.25)" : colors.background} borderRadius="$10"
                paddingHorizontal="$1.5" paddingVertical="$0.5" minWidth={20} alignItems="center"
                justifyContent="center"
        >
            <Text fontSize={11} fontWeight="700" color={active ? colors.white : colors.textSecondary}>
                {count}
            </Text>
        </XStack>
    );
}

export default FilterBadge;