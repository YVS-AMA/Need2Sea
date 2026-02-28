import { Dimensions, Image, View, StyleSheet, Animated } from "react-native";
import { useEffect, useRef } from "react";
import { colors } from "../constants/style";
import { SizableText } from "tamagui";

export default function LoadingPage() {
    const { width, height } = Dimensions.get("window");
    const translateY = useRef(new Animated.Value(0)).current;

    useEffect(()=> {
        Animated.loop(
            Animated.sequence([
                Animated.timing(translateY, {
                    toValue: -10,
                    duration: 1000,
                    useNativeDriver: true,
                }),
                Animated.timing(translateY, {
                    toValue: 0,
                    duration: 1000,
                    useNativeDriver: true,
                }),
            ])
        ).start();
    }, [translateY]);

    return (
        <View style={{
            flex: 1,
            justifyContent: "center",
            alignItems: "center",
            backgroundColor: colors.background}}>
            <Animated.Image
                source={require('../../assets/images/cute-diver-holding-shell-ocean-cartoon-vector-icon-illustration-science-nature-icon-isolated.png')}
                style={[
                    {
                        width: width * 0.9,
                        height: height * 0.4,
                        resizeMode: "contain",
                    },
                    {
                        transform: [{ translateY }],
                    },
                ]}
            />
            <SizableText
                size={"$9"}
                fontWeight={"normal"}
                color={colors.primary}
                marginTop={"$4"}
            > Loading...</SizableText>
        </View>
    );
}