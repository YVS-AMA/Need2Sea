import { useEffect, useRef } from "react";
import { Animated, DimensionValue } from "react-native";
import { YStack, XStack } from "tamagui";
import { colors } from "@/src/constants/style";

function SkeletonBox({ width, height, borderRadius = 8 }: { width: DimensionValue, height: number,
    borderRadius?: number }) {
    const opacity = useRef(new Animated.Value(0.3)).current;

    useEffect(() => {
        Animated.loop(
            Animated.sequence([
                Animated.timing(opacity, { toValue: 1, duration: 800, useNativeDriver: true }),
                Animated.timing(opacity, { toValue: 0.3, duration: 800, useNativeDriver: true }),
            ])
        ).start();
    }, [opacity]);

    return (
        <Animated.View style={{width, height, borderRadius, backgroundColor: colors.border, opacity}}/>
    );
}

function SkeletonCard() {
    return (
        <YStack
            flex={1}
            backgroundColor={colors.white}
            borderRadius={16}
            padding={16}
            gap="$2"
            borderWidth={1}
            borderColor={colors.border}
        >
            <SkeletonBox width="60%" height={12} borderRadius={6} />
            <SkeletonBox width="90%" height={10} borderRadius={6} />
            <SkeletonBox width="40%" height={10} borderRadius={6} />
            <XStack marginTop={8} gap="$2">
                <SkeletonBox width={48} height={20} borderRadius={10} />
                <SkeletonBox width={48} height={20} borderRadius={10} />
            </XStack>
        </YStack>
    );
}

export function TasksPageSkeleton() {
    return (
        <YStack flex={1} backgroundColor={colors.background}>
            <YStack
                backgroundColor={colors.white}
                paddingTop="$6"
                paddingBottom="$4"
                paddingHorizontal="$4"
                borderBottomColor={colors.border}
                borderBottomWidth={1}
                gap="$3"
            >
                <XStack justifyContent="space-between" alignItems="center">
                    <SkeletonBox width={120} height={28} borderRadius={8} />
                    <SkeletonBox width={52} height={26} borderRadius={20} />
                </XStack>
                <SkeletonBox width={180} height={13} borderRadius={6} />
                <SkeletonBox width="100%" height={40} borderRadius={12} />
                <XStack gap="$2">
                    {[80, 90, 76, 68, 80].map((w, i) => (
                        <SkeletonBox key={i} width={w} height={30} borderRadius={20} />
                    ))}
                </XStack>
            </YStack>

            <YStack marginTop="$4" paddingHorizontal="$4">
                <SkeletonBox width="100%" height={64} borderRadius={12} />
            </YStack>

            <YStack paddingHorizontal="$4" marginTop="$4" gap="$3">
                {[0, 1, 2].map((row) => (
                    <XStack key={row} gap="$3">
                        <SkeletonCard />
                        <SkeletonCard />
                    </XStack>
                ))}
            </YStack>
        </YStack>
    );
}