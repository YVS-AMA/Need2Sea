import {ReactNode, useRef, useState} from "react";
import {Animated, Pressable, StyleSheet} from "react-native";
import {Card, SizableText, View, XStack, YStack} from "tamagui";
import {colors, globalStyles} from "@/src/constants/style";
import {Ionicons} from "@expo/vector-icons";
import {ChevronDown} from "@tamagui/lucide-icons";

type SectionProps = {
    title: string;
    subtitle?: string;
    icon: ReactNode;
    isComplete: boolean;
    children: ReactNode;
    defaultExpanded?: boolean;
};

function Section({ title, subtitle, icon, isComplete, children, defaultExpanded = false }: SectionProps) {
    const [expanded, setExpanded] = useState(defaultExpanded);
    const rotation = useRef(new Animated.Value(defaultExpanded ? 1 : 0)).current;

    const toggle = () => {
        const toValue = expanded ? 0 : 1;
        Animated.spring(rotation, {
            toValue,
            useNativeDriver: true,
            speed: 20,
            bounciness: 4,
        }).start();
        setExpanded(!expanded);
    };

    const chevronRotation = rotation.interpolate({
        inputRange: [0, 1],
        outputRange: ["0deg", "180deg"],
    });

    return (
        <Card borderRadius="$6" backgroundColor={colors.white} overflow="hidden">
            <Pressable onPress={toggle} style={styles.sectionHeader}>
                <XStack alignItems="center" gap="$2" flex={1}>
                    <View opacity={0.7}>{icon}</View>
                    <SizableText size="$5" fontWeight="700" color={colors.textPrimary} flex={1}>
                        {title}
                    </SizableText>
                </XStack>
                <XStack alignItems="center" gap="$2">
                    {isComplete && (
                        <Ionicons
                            name="checkmark-circle"
                            size={20}
                            color={colors.success}
                        />
                    )}
                    <Animated.View style={{ transform: [{ rotate: chevronRotation }] }}>
                        <ChevronDown size={18} color={colors.secondary} />
                    </Animated.View>
                </XStack>
            </Pressable>

            {expanded && (
                <YStack gap="$3" padding="$3.5" paddingTop="$2">
                    { subtitle &&
                        <SizableText size="$3" fontWeight="500" color={colors.textSecondary} flex={1}>
                            {subtitle}
                        </SizableText>
                    }
                    <View style={globalStyles.divider} />
                    {children}
                </YStack>
            )}
        </Card>
    );
}

const styles = StyleSheet.create({
    sectionHeader: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        padding: 14,
    }
});

export default Section;