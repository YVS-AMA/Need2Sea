import { Pressable } from "react-native";
import { Card, SizableText } from "tamagui";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { CadetMainStackParamList } from "@/src/navigation/CadetMainStack";
import { colors } from "@/src/constants/style";

const AddButton = () => {
    const navigation = useNavigation<NativeStackNavigationProp<CadetMainStackParamList>>();

    return (
        <Pressable
            style={({ pressed }) => [
                {
                    opacity: pressed ? 0.85 : 1,
                    flex: 1,
                    width: "100%",
                },
            ]}
            onPress={() => navigation.navigate("CreateJourney", {})}
        >
            <Card
                padding="$4"
                borderRadius="$6"
                backgroundColor={colors.white}
                borderWidth={2}
                borderColor={colors.border}
                borderStyle="dashed"
                flex={1}
                justifyContent="center"
                alignItems="center"
                minHeight={100}
                width="100%"
            >
                <SizableText size="$9" color={colors.secondary} lineHeight={40}>
                    +
                </SizableText>
            </Card>
        </Pressable>
    );
};

export default AddButton;