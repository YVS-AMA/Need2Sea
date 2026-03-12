import {TILES, tileStyles} from "@/src/constants/home-page.style";
import {useEffect, useRef} from "react";
import {Animated, Dimensions, TouchableOpacity} from "react-native";
import {View, Text} from "tamagui";
import {Ionicons} from "@expo/vector-icons";

function ButtonsTile({ item, index, onPress}: {
    item: typeof TILES[number],
    index: number,
    onPress: (key: string) => void}) {

    const scale = useRef(new Animated.Value(0.96)).current;
    const opacity = useRef(new Animated.Value(0)).current;
    const translateY = useRef(new Animated.Value(30)).current;

    useEffect(() => {
        Animated.parallel([
            Animated.timing(opacity, {toValue: 1, duration: 420, delay: index * 80, useNativeDriver: true}),
            Animated.spring(translateY, { toValue: 0, speed: 12, bounciness: 6, delay: index * 80,
                useNativeDriver: true}),
            Animated.spring(scale, {toValue: 1,speed: 12, bounciness: 6, delay: index * 80, useNativeDriver: true })])
            .start()
    }, []);

    const onPressIn = () => {
        Animated.spring(scale, {toValue: 0.94, useNativeDriver: true, speed: 30, bounciness: 2,}).start();
    };
    const onPressOut = () => {
        Animated.spring(scale, { toValue: 1, useNativeDriver: true, speed: 20, bounciness: 6}).start();
    };

    return (
        <Animated.View
            style={[
                {
                    opacity,
                    transform: [{ scale }, { translateY }],
                    flex: 1
                },
            ]}
        >
            <TouchableOpacity
                style={[tileStyles.card, { backgroundColor: item.light }]}
                activeOpacity={0.95} onPress={() => onPress(item.key)}
                onPressIn={onPressIn} onPressOut={onPressOut}
            >
                <View style={[tileStyles.glow, { backgroundColor: item.accent }]} />
                <View style={[tileStyles.iconBox, { backgroundColor: item.color }]}>
                    <Ionicons name={item.icon as any} size={26} color="#fff" />
                </View>
                <View>
                    <Text style={[tileStyles.label, { color: item.color }]}>
                        {item.label}
                    </Text>

                    <Text style={tileStyles.subLabel}>
                        Tap to open
                    </Text>
                </View>
            </TouchableOpacity>
        </Animated.View>
    );
}

export default ButtonsTile;