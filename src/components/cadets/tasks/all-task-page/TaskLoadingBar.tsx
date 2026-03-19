import { useEffect, useRef } from "react";
import { Animated, StyleSheet } from "react-native";
import { YStack } from "tamagui";
import { colors } from "@/src/constants/style";

interface TaskLoadingSpinnerProps {
    visible: boolean;
}

function TaskLoading({ visible }: TaskLoadingSpinnerProps) {
    const opacity = useRef(new Animated.Value(0)).current;
    const rotation = useRef(new Animated.Value(0)).current;
    const scale = useRef(new Animated.Value(0.8)).current;

    useEffect(() => {
        if (visible) {
            Animated.parallel([
                Animated.timing(opacity, {
                    toValue: 1,
                    duration: 200,
                    useNativeDriver: true,
                }),
                Animated.spring(scale, {
                    toValue: 1,
                    tension: 120,
                    friction: 8,
                    useNativeDriver: true,
                }),
            ]).start();

            Animated.loop(
                Animated.timing(rotation, {
                    toValue: 1,
                    duration: 700,
                    useNativeDriver: true,
                })
            ).start();
        } else {
            Animated.parallel([
                Animated.timing(opacity, {
                    toValue: 0,
                    duration: 200,
                    useNativeDriver: true,
                }),
                Animated.timing(scale, {
                    toValue: 0.8,
                    duration: 150,
                    useNativeDriver: true,
                }),
            ]).start(() => {
                rotation.setValue(0);
            });
        }
    }, [visible]);

    const spin = rotation.interpolate({
        inputRange: [0, 1],
        outputRange: ["0deg", "360deg"],
    });

    if (!visible) return null;

    return (
        <Animated.View style={[styles.overlay, { opacity }]}>
            <Animated.View style={[styles.card, { transform: [{ scale }] }]}>
                <Animated.View style={[styles.spinner, { transform: [{ rotate: spin }] }]}>
                    <YStack style={styles.spinnerInner} />
                </Animated.View>
            </Animated.View>
        </Animated.View>
    );
}

const styles = StyleSheet.create({
    overlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: "rgba(0,0,0,0.25)",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 999,
    },
    card: {
        width: 72,
        height: 72,
        borderRadius: 20,
        backgroundColor: "white",
        alignItems: "center",
        justifyContent: "center",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.12,
        shadowRadius: 16,
        elevation: 12,
    },
    spinner: {
        width: 36,
        height: 36,
        borderRadius: 18,
        borderWidth: 3.5,
        borderColor: colors.primary,
        borderTopColor: "transparent",
    },
    spinnerInner: {
        position: "absolute",
    },
});

export default TaskLoading;