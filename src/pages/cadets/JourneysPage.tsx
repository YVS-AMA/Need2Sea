import { colors } from "@/src/constants/style";
import { Card, ScrollView, SizableText, View, YStack } from "tamagui";
import { useEffect, useState } from "react";
import { FlatList, Pressable, StyleSheet } from "react-native";
import { useDatabase } from "@nozbe/watermelondb/hooks";
import Journey from "@/src/models/Journey";
import {RootStackParamList} from "@/src/navigation/MainStack";
import {useNavigation} from "@react-navigation/native";
import {NativeStackNavigationProp} from "@react-navigation/native-stack";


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
                styles.cardWrapper,
                { opacity: pressed ? 0.85 : 1, width: "100%" }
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
                styles.cardWrapper,
                { opacity: pressed ? 0.85 : 1, width: "100%" }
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
        <ScrollView contentContainerStyle={{ paddingTop: 28, paddingBottom: 48 }} backgroundColor={colors.background}>
            <YStack padding="$4" gap="$5">
                <FlatList
                    data={items}
                    keyExtractor={(item, i) => item.type === "journey" ? item.data.id : `add-${i}`}
                    contentContainerStyle={styles.list}
                    ListHeaderComponent={
                        <SizableText size="$9" fontWeight="800" color={colors.primary} style={styles.header}>
                            Journeys
                        </SizableText>
                    }
                    ListEmptyComponent={null}
                    renderItem={({ item }) => (
                        <View style={styles.row}>
                            {item.type === "journey" ? (
                                <View style={styles.cell}>
                                    {renderJourney({ item: item.data })}
                                </View>
                            ) : (
                                <View style={styles.cell}>
                                    <AddButton />
                                </View>
                            )}
                        </View>
                    )}
                />

            </YStack></ScrollView>
);
}

    const PADDING = 16;

    const styles = StyleSheet.create({
        list: {
            padding: PADDING,
            paddingBottom: 48,
        },
        header: {
            marginBottom: 20,
        },
        row: {
            flexDirection: "row",
            marginBottom: GAP,
            width: "100%",
        },
        cell: {
            flex: 1,
            width: "100%",
        },
        cardWrapper: {
            flex: 1,
            width: "100%",
        },
    });

    export default JourneysPage;