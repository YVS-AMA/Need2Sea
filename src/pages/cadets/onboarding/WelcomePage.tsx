import { colors } from "@/src/constants/style";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { OnboardingStackParamList } from "@/src/navigation/OnboardingStack";
import {Dimensions, Image, KeyboardAvoidingView, Platform} from "react-native";
import { Button, ScrollView, SizableText, YStack } from "tamagui";

function WelcomePage() {
    const navigation = useNavigation<NativeStackNavigationProp<OnboardingStackParamList>>();
    const { width, height } = Dimensions.get("window");

    return (
        <KeyboardAvoidingView
            style={{ flex: 1, backgroundColor: colors.background }}
            behavior={Platform.OS === "ios" ? "padding" : undefined}
        >
            <ScrollView
                contentContainerStyle={{ flexGrow: 1, justifyContent: "center" }}
            >
                <YStack
                    padding="$4"
                    gap="$5"
                    alignItems="center"
                    justifyContent="center"
                    flex={1}
                >
                    <SizableText fontWeight="800">
                        <SizableText size="$9" color={colors.secondary}>Welcome to </SizableText>
                        <SizableText size="$9" color={colors.primary} fontWeight={"bold"}>Need2Sea</SizableText>
                    </SizableText>

                    <Image
                        source={require('../../../../assets/images/cute-diver-sailor-captain-holding-steering-boat-cartoon-vector-icon-illustration-science-transport.png')}
                        style={{
                            width: width * 0.9,
                            height: height * 0.4,
                            resizeMode: "contain",
                        }}
                    />

                    <SizableText
                        size="$6"
                        fontWeight="800"
                        color={colors.textSecondary}
                        textAlign="center"
                        lineHeight={24}
                    >
                        Need2Sea is a comprehensive platform designed to help you stay organized and informed about your
                        cadet training.
                    </SizableText>

                    <Button
                        size="$9"
                        backgroundColor={colors.primary}
                        onPress={() => navigation.navigate("CreateProfile")}
                    >
                        <Button.Text size={"$7"} fontWeight="bold" color={colors.white}>
                            Let's sail together!
                        </Button.Text>
                    </Button>
                </YStack>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

export default WelcomePage;