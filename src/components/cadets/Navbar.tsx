import {TouchableOpacity, Text, View, Animated, Dimensions} from "react-native";
import {colors, styles} from "@/src/constants/style";
import {Ionicons} from "@expo/vector-icons";
import { useNavigation, useRoute } from "@react-navigation/native";
import {useEffect, useRef} from "react";
import {BlurView} from "expo-blur";

const tabs = [
    { name: "Calendar", icon: "calendar-outline", activeIcon: "calendar" },
    { name: "Home", icon: "boat-outline", activeIcon: "boat" },
    { name: "Tasks", icon: "list-outline", activeIcon: "list" },
];

const { width } = Dimensions.get("window");

function Navbar() {
    const navigation = useNavigation<any>();
    const route = useRoute()

    const indicatorPosition = useRef(new Animated.Value(0)).current;
    const activeIndex = tabs.findIndex(tab => tab.name === route.name);
    const tabWidth = width * 0.8 / tabs.length;

    useEffect(() => {
        Animated.spring(indicatorPosition, {
            toValue: activeIndex * tabWidth,
            useNativeDriver: true,
        }).start();
    }, [activeIndex]);


    return (
        <View style={styles.wrapped}>
            <BlurView intensity={60} tint="light" style={styles.blurContainer}>

                <Animated.View style={[
                    styles.indicator,
                    {
                        width: tabWidth,
                        transform: [{ translateX: indicatorPosition }]
                    }
                    ]}
                />

                {tabs.map((tab) => {
                    const isActive = route.name === tab.name;
                    return (
                        <TouchableOpacity
                            key={tab.name} style={styles.navButton}
                            activeOpacity={0.8}
                            onPress={() => navigation.navigate(tab.name)}
                        >
                            <Ionicons name={isActive ? tab.activeIcon : tab.icon} size={26}
                                color={isActive ? colors.secondary : colors.primary}
                            />
                            <Text style={[ styles.navLabel,
                                isActive && {color: colors.secondary}
                            ]}
                            >
                                {tab.name}
                            </Text>
                        </TouchableOpacity>
                    )
                })}
            </BlurView>
        </View>
    )
}

export default Navbar;
