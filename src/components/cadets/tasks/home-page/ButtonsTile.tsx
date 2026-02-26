import {TILES, tileStyles} from "@/src/constants/home-page.style";
import {useEffect, useRef} from "react";
import {Animated, Dimensions, TouchableOpacity} from "react-native";
import {View, Text} from "tamagui";
import {Ionicons} from "@expo/vector-icons";

const {width} = Dimensions.get('window');
const CARD_GAP = 14;
const H_PAD   = 20;
const CARD_W  = (width - H_PAD * 2 - CARD_GAP) / 2;


function ButtonsTile({ item, index, onPress}: {
    item: typeof TILES[number],
    index: number,
    onPress: (key: string) => void}) {

    const scale = useRef(new Animated.Value(1)).current;
    const opacity = useRef(new Animated.Value(0)).current;
    const translateY = useRef(new Animated.Value(24)).current;

    useEffect(() => {
        Animated.parallel([
            Animated.timing(opacity, { toValue: 1, duration: 380, delay: index * 70, useNativeDriver: true}),
            Animated.spring(translateY, { toValue: 0, speed: 14, bounciness: 6, delay: index * 70,
                useNativeDriver: true }),
        ]).start();
    }, []);

    const onPressIn  = () => Animated.spring(scale, { toValue: 0.94, useNativeDriver: true, speed: 30, bounciness: 4 }).start();
    const onPressOut = () => Animated.spring(scale, { toValue: 1, useNativeDriver: true, speed: 20, bounciness: 8 }).start();

    const isWide = item.key === 'steering';
    const height = item.key === 'tasks' ? CARD_W * 1.55 : CARD_W * 0.95;

    return (
        <Animated.View
            style={[tileStyles.wrapper,
                {
                    width: isWide ? '100%' : CARD_W,
                    height: isWide ? 110 : height, opacity,
                    transform:  [{ scale }, { translateY }],
                },
            ]}
        >
            <TouchableOpacity
                style={[tileStyles.card, { backgroundColor: item.light }]}
                activeOpacity={1}
                onPress={() => onPress(item.key)}
                onPressIn={onPressIn}
                onPressOut={onPressOut}
            >
                <View style={[tileStyles.circle, { backgroundColor: item.accent + '22' }]} />

                <View style={[tileStyles.iconBox, { backgroundColor: item.color }]}>
                    <Ionicons name={item.icon as any} size={isWide ? 26 : 24} color="#fff" />
                </View>

                <Text style={[tileStyles.label, { color: item.color }]}>{item.label}</Text>

                <View style={[tileStyles.arrow, { backgroundColor: item.color + '18' }]}>
                    <Ionicons name="arrow-forward" size={13} color={item.color} />
                </View>
            </TouchableOpacity>
        </Animated.View>
    );
}

export default ButtonsTile;