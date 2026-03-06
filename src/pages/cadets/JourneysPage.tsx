import { colors } from "@/src/constants/style";
import {Button, Card, ScrollView, SizableText, View, XStack, YStack} from "tamagui";
import { useEffect, useState } from "react";
import {  Pressable } from "react-native";
import { useDatabase } from "@nozbe/watermelondb/hooks";
import Journey from "@/src/models/Journey";
import {RootStackParamList} from "@/src/navigation/MainStack";
import {useNavigation} from "@react-navigation/native";
import {NativeStackNavigationProp} from "@react-navigation/native-stack";
import {Ionicons} from "@expo/vector-icons";

function JourneysPage() {
    const database = useDatabase();
    const [journeys, setJourneys] = useState<Journey[]>([]);
    const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

    useEffect(() => {
        if (!database) return;

        const subscription = database
            .get<Journey>("journeys")
            .query()
            .observe()
            .subscribe(setJourneys);
        return () => subscription.unsubscribe();
    }, [database]);

    const renderJourney = ({ item }: { item: Journey }) => (
        <Pressable
            style={({ pressed }) => [
                { opacity: pressed ? 0.85 : 1,
                    flex: 1,
                    width: "100%"

                }
            ]}
            onPress={() => navigation.navigate("Journey", { journeyId: item.id })}
        >
            <Card
                padding="$4"
                borderRadius="$6"
                backgroundColor={item.isActive ? colors.success : colors.white}
                flex={1}
                justifyContent="center"
                alignItems="center"
                minHeight={100}
                width="100%"
            >
                <SizableText
                    size="$5"
                    fontWeight="700"
                    color={item.isActive ? colors.white : colors.textPrimary}
                    textAlign="center"
                >
                    {item.shipName}
                </SizableText>
            </Card>
        </Pressable>
    );

    const AddButton = () => (
        <Pressable
            style={({ pressed }) => [
                { opacity: pressed ? 0.85 : 1,
                    flex: 1,
                    width: "100%"
                }
            ]}
            onPress={() => navigation.navigate("CreateJourney")}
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


    const items: Array<{ type: "journey"; data: Journey } | { type: "add" }> = [
        ...journeys.map((j) => ({ type: "journey" as const, data: j })),
        { type: "add" as const },
    ];

    return (
        <ScrollView contentContainerStyle={{ paddingVertical: 48 }} backgroundColor={colors.background}>
            <YStack padding="$4" gap="$5">
                <XStack paddingTop={"$4"} alignItems="center" justifyContent="flex-start">
                    <Button>
                        <Ionicons
                            name="arrow-back"
                            size={24}
                            color={colors.primary}
                            onPress={() => navigation.navigate("Profile")}
                        />

                    </Button>
                    <SizableText size="$9" fontWeight="800" color={colors.primary}>
                        Journeys
                    </SizableText>
                </XStack>
                {items.map((item, i) => (
                    <View key={item.type === "journey" ? item.data.id : `add-${i}`} style={{ width: "100%" }}>
                        {item.type === "journey" ? (
                            renderJourney({ item: item.data })
                        ) : (
                            <AddButton />
                        )}
                    </View>
                ))}
            </YStack>
        </ScrollView>
    );
}

    export default JourneysPage;