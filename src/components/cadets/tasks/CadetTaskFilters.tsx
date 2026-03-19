import { Pressable } from "react-native";
import { XStack, Text } from "tamagui";
import FilterBadge from "@/src/components/cadets/tasks/all-task-page/FilterBadge";
import useFilterChipStyle from "@/src/hooks/cadets/useFilterChipStyle";

interface CadetTaskFilterProps {
    label: string;
    active: boolean;
    count: number;
    onPress: () => void;
}

function CadetTaskFilter({ label, active, count, onPress }: CadetTaskFilterProps) {
    const style = useFilterChipStyle(active);

    return (
        <Pressable onPress={onPress}>
            <XStack
                backgroundColor={style.backgroundColor}
                borderColor={style.borderColor}
                borderWidth={1}
                paddingHorizontal="$3"
                paddingVertical="$1.5"
                marginRight="$2"
                borderRadius="$10"
                alignItems="center"
                gap="$1.5"
                shadowColor={style.shadowColor}
                shadowRadius={style.shadowRadius}
                shadowOffset={{ width: 0, height: 2 }}
                shadowOpacity={style.shadowOpacity}
            >
                <Text fontSize={13} fontWeight="600" color={style.labelColor}>
                    {label}
                </Text>
                <FilterBadge count={count} active={active} />
            </XStack>
        </Pressable>
    );
}

export default CadetTaskFilter;