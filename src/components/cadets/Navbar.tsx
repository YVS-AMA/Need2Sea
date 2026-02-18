import {TouchableOpacity, Text, View, Animated} from "react-native";
import {colors, styles} from "@/src/constants/style";
import {Ionicons} from "@expo/vector-icons";
import { useNavigation, useRoute } from "@react-navigation/native";
import {useEffect, useRef} from "react";

const tabs = [
    { name: "Calendar", icon: "calendar-outline", activeIcon: "calendar" },
    { name: "Home", icon: "boat-outline", activeIcon: "boat" },
    { name: "Tasks", icon: "list-outline", activeIcon: "list" },
];


function Navbar() {
    const navigation = useNavigation<any>();
    const route = useRoute()

    const indicatorPosition = useRef(new Animated.Value(0)).current;
    const activeIndex = tabs.findIndex(tab => tab.name === route.name);

    useEffect(() => {
        Animated.spring(indicatorPosition, {
            toValue: activeIndex * 100,
            useNativeDriver: true,
        }).start();
    }, [activeIndex]);


    return (
        <View style={styles.navbarContainer}>
            <View style={styles.navbar}>

                <Animated.View style={[
                    styles.activeIndicator,
                    {
                        transform: [{ translateX: indicatorPosition }]
                    }
                    ]}
                />

                {tabs.map((tab, index) => {
                    const isActive = route.name === tab.name;
                    return (
                        <TouchableOpacity
                            key={tab.name} style={styles.navButton}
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
            </View>
        </View>
    )
}

export default Navbar;
