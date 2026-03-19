import {ComponentProps, useEffect, useRef} from "react";
import {Animated, Dimensions, TouchableOpacity} from "react-native";
import {View, Text, YStack} from "tamagui";
import {Ionicons} from "@expo/vector-icons";
import {tileStyle, tileColors} from "@/src/constants/captain-home-page.style";

interface CenterTileProps {
    onPress: () => void;
    ionIconName: ComponentProps<typeof Ionicons>["name"];
    label: string;
    sublabel: string;
}

function CenterTile( {onPress, ionIconName, label, sublabel} : CenterTileProps ) {
    const scale = useRef(new Animated.Value(0.96)).current;
    const opacity = useRef(new Animated.Value(0)).current;
    const translateY = useRef(new Animated.Value(30)).current;

    const windowWidth = Dimensions.get('window').width;
    const buttonDimension = windowWidth * 0.75;

    useEffect(() => {
        Animated.parallel([
            Animated.timing(opacity, { toValue: 1, duration: 420, useNativeDriver: true }),
            Animated.spring(translateY, { toValue: 0, speed: 12, bounciness: 6, useNativeDriver: true }),
            Animated.spring(scale, { toValue: 1, speed: 12, bounciness: 6, useNativeDriver: true }),
        ]).start();
    }, []);

    const onPressIn = () => {
        Animated.spring(scale, { toValue: 0.94, useNativeDriver: true, speed: 30, bounciness: 2 }).start();
    };

    const onPressOut = () => {
        Animated.spring(scale, { toValue: 1, useNativeDriver: true, speed: 20, bounciness: 6 }).start();
    };

    return (
        <Animated.View style={[{ opacity, width: buttonDimension , height: buttonDimension,  transform: [{ scale }, { translateY }] }]}>
            <TouchableOpacity
                style={[tileStyle.card, {
                    backgroundColor: tileColors.light,
                     }]}
                activeOpacity={0.95}
                onPress={onPress}
                onPressIn={onPressIn}
                onPressOut={onPressOut}
            >
                <View style={[tileStyle.glow, { backgroundColor: tileColors.accent }]} />

                <YStack alignItems="center" gap={16} paddingVertical={8}>
                    <View style={[tileStyle.iconBox, { backgroundColor: tileColors.main }]}>
                        <Ionicons name={ionIconName} size={40} color="#fff" />
                    </View>

                    <YStack alignItems="center" gap={6}>
                        <Text style={[tileStyle.label, { color: tileColors.main }]}>
                            {label}
                        </Text>
                        <Text style={[tileStyle.subLabel]}>
                            {sublabel}
                        </Text>
                    </YStack>
                </YStack>
            </TouchableOpacity>
        </Animated.View>
    );
}

export default CenterTile;