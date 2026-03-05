import { Dimensions, Image, View, StyleSheet, Animated } from "react-native";
import { colors } from "../constants/style";
import {SizableText} from "tamagui";

export default function ErrorPage({ error }: { error: Error }) {
    const { width, height } = Dimensions.get("window");

    return (
        <View style={{
        flex: 1,
            justifyContent: "center",
            alignItems: "center",
            backgroundColor: colors.background}}>

            <SizableText
                size={"$9"}
                fontWeight={"normal"}
                color={colors.primary}
            > Something went wrong... </SizableText>

    <Image
        source={require('../../assets/images/diver_5_06-Picsart-BackgroundRemover.png')}
    style={[
            {
                width: width * 0.9,
                height: height * 0.4,
                resizeMode: "contain",
            },
]}
    />
            <SizableText size="$6" textAlign="center" color={colors.textSecondary}>
                {error.message}
            </SizableText>

        </View>
);
}