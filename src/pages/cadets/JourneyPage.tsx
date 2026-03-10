import { colors } from "@/src/constants/style";
import {
    Button,
    Card,
    SizableText,
    View,
    YStack,
    XStack,
} from "tamagui";
import { useState, useEffect } from "react";
import {
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    Alert,
} from "react-native";
import { useDatabase } from "@nozbe/watermelondb/hooks";
import Journey from "@/src/models/Journey";
import ShipType from "@/src/models/ShipType";
import {useNavigation} from "@react-navigation/native";
import {Ionicons} from "@expo/vector-icons";
import {RouteProp, useRoute} from "@react-navigation/core";
import { CadetMainStackParamList } from "@/src/navigation/MainStack";
import { toast } from "sonner-native";
import { Q } from "@nozbe/watermelondb";

function JourneyPage() {
    const route = useRoute<RouteProp<CadetMainStackParamList, "Journey">>();
    const { journeyId } = route.params;
    const database = useDatabase();
    const navigation = useNavigation();

    const [journey, setJourney] = useState<Journey | null>(null);
    const [shipType, setShipType] = useState<ShipType | null>(null);
    const [loading, setLoading] = useState(true);
    const [acting, setActing] = useState(false);

    useEffect(() => {
        const subscription = database
            .get<Journey>("journeys")
            .findAndObserve(journeyId)
            .subscribe(async (j) => {
                setJourney(j);
                if (j.shipTypeId) {
                    const st = await database.get<ShipType>("ship_types").find(j.shipTypeId);
                    setShipType(st);
                }
                setLoading(false);
            });
        return () => subscription.unsubscribe();
    }, [journeyId]);

    const handleEndJourney = () => {
        Alert.alert(
            "End Journey",
            "Are you sure you want to end this journey? The end date will be set to today.",
            [
                { text: "Cancel", style: "cancel" },
                {
                    text: "End Journey",
                    style: "destructive",
                    onPress: async () => {
                        if (!journey || acting) return;
                        setActing(true);
                        try {
                            await database.write(async () => {
                                await journey.update((j) => {
                                    j.endDate = new Date();
                                    j.isActive = false;
                                });
                            });
                            toast.success("Journey ended successfully!");
                            navigation.navigate("Journeys")
                        } catch (e) {
                            console.error(e);
                            toast.error("Failed to end journey.");
                        } finally {
                            setActing(false);
                        }
                    },
                },
            ]
        );
    };

    const handleMarkAsActive = async () => {
        if (!journey || acting) return;
        setActing(true);
        try {
            await database.write(async () => {
                // Deactivate any currently active journeys first
                const activeJourneys = await database
                    .get<Journey>("journeys")
                    .query(Q.where("is_active", true))
                    .fetch();
                for (const active of activeJourneys) {
                    await active.update((j) => {
                        j.isActive = false;
                    });
                }
                // Mark this journey as active
                await journey.update((j) => {
                    j.isActive = true;
                    j.endDate = undefined;
                });
            });
            toast.success("Journey marked as active!");
            navigation.navigate("Home")
        } catch (e) {
            console.error(e);
            toast.error("Failed to activate journey.");
        } finally {
            setActing(false);
        }
    };

    const handleDeleteJourney = () => {
        Alert.alert(
            "Delete Journey",
            "This will permanently remove the journey. This action cannot be undone.",
            [
                { text: "Cancel", style: "cancel" },
                {
                    text: "Delete",
                    style: "destructive",
                    onPress: async () => {
                        if (!journey || acting) return;
                        setActing(true);
                        try {
                            await database.write(async () => {
                                await journey.destroyPermanently();
                            });
                            navigation.navigate("Journeys")
                            toast.success("Journey deleted successfully!");
                        } catch (e) {
                            console.error(e);
                            toast.error( "Failed to delete journey.");
                        } finally {
                            setActing(false);
                        }
                    },
                },
            ]
        );
    };

    if (loading || !journey) {
        return (
            <View flex={1} alignItems="center" justifyContent="center" backgroundColor={colors.background}>
                <SizableText color={colors.secondary}>Loading journey...</SizableText>
            </View>
        );
    }

    const isActive = journey.isActive;

    return (
        <KeyboardAvoidingView
            style={{ flex: 1, backgroundColor: colors.background }}
            behavior={Platform.OS === "ios" ? "padding" : undefined}
        >
            <ScrollView contentContainerStyle={{ paddingVertical: 48}}>
                <YStack padding="$4" gap="$5">

                    <YStack gap="$1">
                        <XStack alignItems="center" justifyContent="space-between">

                            <Button>
                                <Ionicons
                                    name="arrow-back"
                                    size={24}
                                    color={colors.primary}
                                    onPress={() => navigation.navigate("Journeys")}
                                />

                            </Button>

                            <SizableText size="$9" fontWeight="800" color={colors.primary}>
                                {journey.shipName}
                            </SizableText>
                            <View
                                paddingHorizontal="$3"
                                paddingVertical="$1.5"
                                borderRadius="$10"
                                backgroundColor={isActive ? colors.success : colors.secondary}
                            >
                                <SizableText size="$2" fontWeight="700" color={colors.white}>
                                    {isActive ? "ACTIVE" : "ENDED"}
                                </SizableText>
                            </View>
                        </XStack>
                        <SizableText size="$4" color={colors.secondary}>
                            {journey.shipCallsign} · IMO {journey.imoNumber}
                        </SizableText>
                    </YStack>

                    {/* Ship Information */}
                    <Card padding="$3.5" borderRadius="$6" backgroundColor={colors.white}>
                        <YStack gap="$3">
                            <SizableText size="$6" fontWeight="700">Ship Information</SizableText>

                            <InfoRow label="Ship Name" value={journey.shipName} />
                            <InfoRow label="Callsign" value={journey.shipCallsign} />
                            <InfoRow label="IMO Number" value={journey.imoNumber} />
                            <InfoRow label="Ship Type" value={shipType?.shipType ?? "—"} />
                        </YStack>
                    </Card>

                    {/* Crew */}
                    <Card padding="$3.5" borderRadius="$6" backgroundColor={colors.white}>
                        <YStack gap="$3">
                            <SizableText size="$6" fontWeight="700">Crew</SizableText>

                            <InfoRow label="Captain" value={journey.nameCaptain} />
                            <InfoRow label="Supervising Officer" value={journey.nameSupervisingOfficer} />
                        </YStack>
                    </Card>

                    {/* Journey Dates */}
                    <Card padding="$3.5" borderRadius="$6" backgroundColor={colors.white}>
                        <YStack gap="$3">
                            <SizableText size="$6" fontWeight="700">Journey Dates</SizableText>

                            <InfoRow
                                label="Start Date"
                                value={journey.startDate
                                    ? new Date(journey.startDate).toLocaleDateString()
                                    : "—"}
                            />
                            <InfoRow
                                label="End Date"
                                value={journey.endDate
                                    ? new Date(journey.endDate).toLocaleDateString()
                                    : "Ongoing"}
                                valueColor={isActive ? colors.success ?? "#22c55e" : undefined}
                            />
                        </YStack>
                    </Card>

                    {/* Actions */}
                    {isActive && (
                        <Button
                            size="$5"
                            backgroundColor={colors.danger}
                            disabled={acting}
                            opacity={acting ? 0.6 : 1}
                            onPress={handleEndJourney}
                        >
                            <Button.Text fontWeight="bold" color={colors.white}>
                                {acting ? "Ending..." : "End Journey"}
                            </Button.Text>
                        </Button>
                    )}

                    {!isActive && (
                        <YStack gap="$3">
                            <Button
                                size="$5"
                                backgroundColor={colors.success}
                                disabled={acting}
                                opacity={acting ? 0.6 : 1}
                                onPress={handleMarkAsActive}
                            >
                                <Button.Text fontWeight="bold" color={colors.white}>
                                    {acting ? "Activating..." : "Mark as Active"}
                                </Button.Text>
                            </Button>

                            <Button
                                size="$5"
                                backgroundColor={colors.white}
                                borderWidth={1}
                                borderColor={colors.danger}
                                disabled={acting}
                                opacity={acting ? 0.6 : 1}
                                onPress={handleDeleteJourney}
                            >
                                <Button.Text fontWeight="bold" color={colors.danger}>
                                    {acting ? "Deleting..." : "Delete Journey"}
                                </Button.Text>
                            </Button>
                        </YStack>
                    )}
                </YStack>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

type InfoRowProps = {
    label: string;
    value: string;
    valueColor?: string;
};

function InfoRow({ label, value, valueColor }: InfoRowProps) {
    return (
        <XStack justifyContent="space-between" alignItems="center">
            <SizableText size="$3" color={colors.secondary} flex={1}>
                {label}
            </SizableText>
            <SizableText
                size="$4"
                fontWeight="600"
                color={valueColor ?? colors.textPrimary}
                textAlign="right"
                flex={2}
            >
                {value}
            </SizableText>
        </XStack>
    );
}

export default JourneyPage;
