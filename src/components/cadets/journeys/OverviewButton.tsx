import { useState, useEffect } from "react";
import { Pressable } from "react-native";
import { Card, SizableText } from "tamagui";
import { colors } from "@/src/constants/style";
import { database } from "@/src/databaseConfig/index.native";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { CadetMainStackParamList } from "@/src/navigation/CadetMainStack";
import { toast } from "sonner-native";
import Journey from "@/src/models/Journey";

const OverviewButton = () => {
    const [journeys, setJourneys] = useState<Journey[]>([]);
    const navigation = useNavigation<NativeStackNavigationProp<CadetMainStackParamList>>();

    useEffect(() => {
        const fetchJourneys = async () => {
            const fetchedJourneys = await database.get<Journey>("journeys").query().fetch();
            setJourneys(fetchedJourneys);
        };
        fetchJourneys();
    }, []);

    const activeJourney = journeys.find((j) => j.isActive);

    const handleOverview = async () => {
        if (!activeJourney) return;
        await database.write(async () => {
            await activeJourney.update((j) => {
                j.isActive = false;
            });
        });
        toast.success("Journey overview activated");
        navigation.navigate("Home");
    };

    return (
        <Pressable
            style={({ pressed }) => [
                {
                    opacity: pressed ? 0.85 : 1,
                    flex: 1,
                    width: "100%",
                },
            ]}
            onPress={handleOverview}
        >
            <Card
                padding="$4"
                borderRadius="$6"
                backgroundColor={!activeJourney ? colors.primary : colors.white}
                borderWidth={2}
                borderColor={colors.primary}
                flex={1}
                justifyContent="center"
                alignItems="center"
                minHeight={100}
                width="100%"
            >
                <SizableText
                    size="$5"
                    fontWeight="700"
                    color={!activeJourney ? colors.white : colors.primary}
                    textAlign="center"
                >
                    Overview
                </SizableText>
            </Card>
        </Pressable>
    );
};

export default OverviewButton;