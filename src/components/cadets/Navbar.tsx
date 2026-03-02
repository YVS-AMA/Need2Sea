import {TouchableOpacity, View, Animated, Dimensions, Platform} from "react-native";
import {colors, navbarStyles} from "@/src/constants/style";
import {TouchableOpacity, View, Animated, Platform} from "react-native";
import {colors, NAVBAR_WIDTH, styles} from "@/src/constants/style";
import {Ionicons} from "@expo/vector-icons";
import {useCallback, useEffect, useRef} from "react";
import {BlurView} from "expo-blur";
import {RootStackParamList, TAB_ORDER} from "@/src/navigation/MainStack";
import { navigationRef } from "@/src/refs/navigation-ref";
import {useDirection} from "@/src/navigation/NavigationDirection";

import {RootStackParamList} from "@/src/navigation/MainStack";
import {navigationRef} from "@/src/refs/navigation-ref";

const tabs = [
    { name: "Settings", icon: "settings-outline", activeIcon: "settings" },
    { name: "Home", icon: "boat-outline", activeIcon: "boat" },
    { name: "Tasks", icon: "list-outline", activeIcon: "list" },
];

const { width } = Dimensions.get('window');
export const NAVBAR_WIDTH = width * 0.82;
const TAB_ORDER: (keyof RootStackParamList)[] = ["Calendar", "Home", "Tasks"];
const TAB_WIDTH = NAVBAR_WIDTH / tabs.length;

interface NavbarProps {
    currentRoute: string;
}

function Navbar({currentRoute}: NavbarProps) {
    const { setDirection } = useDirection();
    const activeIndex = Math.max(0, tabs.findIndex((t) => t.name === currentRoute));
    const prevIndexRef = useRef(activeIndex);

    const indicatorX   = useRef(new Animated.Value(activeIndex * TAB_WIDTH + TAB_WIDTH * 0.2)).current;
    const indicatorW   = useRef(new Animated.Value(TAB_WIDTH * 0.6)).current;
    const labelOpacity = useRef(tabs.map((_, i) =>
        new Animated.Value(i === activeIndex ? 1 : 0))).current;
    const iconScale    = useRef(tabs.map((_, i) =>
        new Animated.Value(i === activeIndex ? 1.15 : 1))).current;

    useEffect(() => {
        labelOpacity[activeIndex].setValue(1)
        iconScale[activeIndex].setValue(1.15);
    }, []);

    useEffect(() => {
        const prev = prevIndexRef.current;
        if (prev === activeIndex) return;
        prevIndexRef.current = activeIndex;

        const fromX = prev * TAB_WIDTH + TAB_WIDTH * 0.2;
        const toX= activeIndex * TAB_WIDTH + TAB_WIDTH * 0.2;
        const stretchW = Math.abs(activeIndex - prev) * TAB_WIDTH + TAB_WIDTH * 0.6;
        const stretchX = Math.min(fromX, toX);

        Animated.parallel([
            Animated.spring(indicatorX, { toValue: stretchX, useNativeDriver: false, speed: 30, bounciness: 1 }),
            Animated.spring(indicatorW, { toValue: stretchW, useNativeDriver: false, speed: 30, bounciness: 1 }),
        ]).start(() => {
            Animated.parallel([
                Animated.spring(indicatorX, { toValue: toX, useNativeDriver: false, speed: 22, bounciness: 8 }),
                Animated.spring(indicatorW, { toValue: TAB_WIDTH * 0.6, useNativeDriver: false, speed: 22,
                    bounciness: 8 }),
            ]).start();
        });

        Animated.timing(labelOpacity[prev], { toValue: 0, duration: 150, useNativeDriver: true }).start();
        Animated.timing(labelOpacity[activeIndex], { toValue: 1, duration: 220, useNativeDriver: true }).start();

        Animated.sequence([
            Animated.timing(iconScale[activeIndex], { toValue: 0.85, duration: 80, useNativeDriver: true }),
            Animated.spring (iconScale[activeIndex], { toValue: 1.15, useNativeDriver: true, speed: 20,
                bounciness: 14}),
        ]).start();
        Animated.timing(iconScale[prev], { toValue: 1, duration: 200, useNativeDriver: true }).start();
    }, [activeIndex]);

    const handlePress = useCallback((tabName: string) => {
        if (tabName === currentRoute) return;
        const currentIdx = TAB_ORDER.indexOf(currentRoute as keyof RootStackParamList);
        const targetIdx  = TAB_ORDER.indexOf(tabName as keyof RootStackParamList);

        setDirection(targetIdx > currentIdx ? 'slide_from_right' : 'slide_from_left');

        setTimeout(() => {navigationRef.current?.navigate(tabName as any)}, 0);
        }, [currentRoute, setDirection]);

    return (
        <View style={navbarStyles.wrapper} pointerEvents="box-none">
            <View style={navbarStyles.shadow}>
                <BlurView intensity={Platform.OS === 'ios' ? 70 : 100} tint="light" style={navbarStyles.blur}
                >
                    <View style={navbarStyles.glassTint} />
                    <Animated.View style={[navbarStyles.pill, { left: indicatorX, width: indicatorW }]} />
                    <View style={navbarStyles.topHighlight} />

                    {tabs.map((tab, i) => {
                        const isActive = currentRoute === tab.name;
                        return (
                            <TouchableOpacity key={tab.name} style={navbarStyles.tab}
                                activeOpacity={0.7} onPress={() => handlePress(tab.name)}
                            >
                                <Animated.View style={{ transform: [{ scale: iconScale[i] }] }}>
                                    <Ionicons name={(isActive ? tab.activeIcon : tab.icon) as any}
                                        size={24} color={isActive ? colors.secondary : colors.glass.inactiveIcon}
                                    />
                                </Animated.View>
                                <Animated.Text style={[navbarStyles.label, { opacity: labelOpacity[i] }]}
                                               numberOfLines={1}
                                >
                                    {tab.name}
                                </Animated.Text>
                            </TouchableOpacity>
                        );
                    })}
                </BlurView>
            </View>
        </View>
    );

}

export default Navbar;
