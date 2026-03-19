import {colors} from "@/src/constants/style";
import {
    Button,
    Card,
    Input,
    SizableText,
    View,
    YStack,
    XStack,
} from "tamagui";
import { useState, useMemo, useEffect } from "react";
import { toast } from "sonner-native";
import {
    KeyboardAvoidingView,
    Platform,
    Pressable,
    ScrollView,
} from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import { useDatabase } from "@nozbe/watermelondb/hooks";
import Journey from "@/src/models/Journey";
import ShipType from "@/src/models/ShipType";
import {useNavigation, useRoute, RouteProp} from "@react-navigation/native";
import { Q } from "@nozbe/watermelondb";
import {SelectModal} from "@/src/components/SelectModal";
import {Ionicons} from "@expo/vector-icons";
import {CadetMainStackParamList} from "@/src/navigation/CadetMainStack";
import {NativeStackNavigationProp} from "@react-navigation/native-stack";

function CreateJourneyPage() {
    const database = useDatabase();
    const navigation = useNavigation<NativeStackNavigationProp<CadetMainStackParamList>>();
    const route = useRoute<RouteProp<CadetMainStackParamList, "CreateJourney">>();
    const isFirstJourney = route.params?.isFirstJourney;

    const [shipName, setShipName] = useState("");
    const [shipCallsign, setShipCallsign] = useState("");
    const [imoNumber, setImoNumber] = useState("");
    const [nameSupervisingOfficer, setNameSupervisingOfficer] = useState("");
    const [nameCaptain, setNameCaptain] = useState("");
    const [startDate, setStartDate] = useState<Date | null>(null);
    const [endDate, setEndDate] = useState<Date | null>(null);
    const [selectedShipType, setSelectedShipType] = useState<ShipType | null>(null);

    const [shipTypes, setShipTypes] = useState<ShipType[]>([]);
    const [showStartDatePicker, setShowStartDatePicker] = useState(false);
    const [showEndDatePicker, setShowEndDatePicker] = useState(false);
    const [showShipTypeDropdown, setShowShipTypeDropdown] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        const subscription = database
            .get<ShipType>("ship_types")
            .query()
            .observe()
            .subscribe(setShipTypes);
        return () => subscription.unsubscribe();
    }, [database]);

    const onStartDateChange = (_: any, selectedDate?: Date) => {
        if (Platform.OS !== "ios") setShowStartDatePicker(false);
        if (selectedDate) setStartDate(selectedDate);
    };

    const onEndDateChange = (_: any, selectedDate?: Date) => {
        if (Platform.OS !== "ios") setShowEndDatePicker(false);
        if (selectedDate) setEndDate(selectedDate);
    };

    const isFormValid = useMemo(() => {
        return Boolean(
            shipName.trim() &&
            shipCallsign.trim() &&
            imoNumber.trim() &&
            nameSupervisingOfficer.trim() &&
            nameCaptain.trim() &&
            startDate &&
            endDate &&
            selectedShipType
        );
    }, [shipName, shipCallsign, imoNumber, nameSupervisingOfficer, nameCaptain, startDate, endDate, selectedShipType]);

    const handleSubmit = async () => {
        setSubmitted(true);
        if (!isFormValid || saving) return;

        const activeJourneys = await database
            .get<Journey>("journeys")
            .query(Q.where("is_active", true))
            .fetch();

        if (activeJourneys.length > 0) {
            toast.success("You already have an active journey.");
            return;
        }

        setSaving(true);
        try {
            await database.write(async () => {
                await database.get<Journey>("journeys").create((journey) => {
                    journey.shipName = shipName;
                    journey.shipCallsign = shipCallsign;
                    journey.imoNumber = imoNumber;
                    journey.nameSupervisingOfficer = nameSupervisingOfficer;
                    journey.nameCaptain = nameCaptain;
                    journey.startDate = startDate!;
                    journey.endDate = endDate!;
                    journey.shipTypeId = selectedShipType!.id;
                    journey.isActive = true;
                });
            });
            toast.success("Journey created successfully!");
            navigation.navigate("Home");
        } catch (error) {
            console.error(error);
            toast.error( "Failed to create journey.");
        } finally {
            setSaving(false);
        }
    };

    const showError = submitted && !isFormValid;

    return (
        <KeyboardAvoidingView
            style={{ flex: 1, backgroundColor: colors.background }}
            behavior={Platform.OS === "ios" ? "padding" : undefined}
        >
            <ScrollView contentContainerStyle={{ paddingVertical: 48 }}>
                <YStack padding="$4" gap="$5">
                    <XStack paddingTop={"$4"} alignItems="center" justifyContent="flex-start">
                    {!isFirstJourney && (
                        <Button>
                            <Ionicons
                                name="arrow-back"
                                size={24}
                                color={colors.primary}
                                onPress={() => navigation.navigate("Journeys")}
                            />
                        </Button>
                    )}
                    <SizableText size="$9" fontWeight="800" color={colors.primary}>
                        Create Journey
                    </SizableText>
                    </XStack>

                    {/* Ship Information */}
                    <Card padding="$3.5" borderRadius="$6" backgroundColor={colors.white}>
                        <YStack gap="$3">
                            <SizableText size="$6" fontWeight="700">
                                Ship Information
                            </SizableText>

                            <Input
                                value={shipName}
                                onChangeText={setShipName}
                                placeholder="Ship name"
                                borderColor={submitted && !shipName ? colors.danger : undefined}
                            />

                            <XStack gap="$3">
                                <Input
                                    flex={1}
                                    value={shipCallsign}
                                    onChangeText={setShipCallsign}
                                    placeholder="Callsign"
                                    borderColor={submitted && !shipCallsign ? colors.danger : undefined}
                                />
                                <Input
                                    flex={1}
                                    value={imoNumber}
                                    onChangeText={setImoNumber}
                                    placeholder="IMO number"
                                    borderColor={submitted && !imoNumber ? colors.danger : undefined}
                                />
                            </XStack>

                            {/* Ship Type Dropdown */}
                            <Pressable onPress={() => setShowShipTypeDropdown(true)}>
                                <View pointerEvents="none">
                                    <Input
                                        value={selectedShipType?.shipType ?? ""}
                                        placeholder="Ship type"
                                        borderColor={submitted && !selectedShipType ? colors.danger : undefined}
                                    />
                                </View>
                            </Pressable>
                        </YStack>
                    </Card>

                    {/* Crew */}
                    <Card padding="$3.5" borderRadius="$6" backgroundColor={colors.white}>
                        <YStack gap="$3">
                            <SizableText size="$6" fontWeight="700">
                                Crew
                            </SizableText>

                            <Input
                                value={nameCaptain}
                                onChangeText={setNameCaptain}
                                placeholder="Captain name"
                                borderColor={submitted && !nameCaptain ? colors.danger : undefined}
                            />

                            <Input
                                value={nameSupervisingOfficer}
                                onChangeText={setNameSupervisingOfficer}
                                placeholder="Supervising officer name"
                                borderColor={submitted && !nameSupervisingOfficer ? colors.danger : undefined}
                            />
                        </YStack>
                    </Card>

                    {/* Journey Dates */}
                    <Card padding="$3.5" borderRadius="$6" backgroundColor={colors.white}>
                        <YStack gap="$3">
                            <SizableText size="$6" fontWeight="700">
                                Journey Dates
                            </SizableText>

                            <Pressable onPress={() => setShowStartDatePicker(true)}>
                                <View pointerEvents="none">
                                    <Input
                                        value={startDate ? startDate.toLocaleDateString() : ""}
                                        placeholder="Start date"
                                        borderColor={submitted && !startDate ? colors.danger : undefined}
                                    />
                                </View>
                            </Pressable>

                            {showStartDatePicker && (
                                <DateTimePicker
                                    value={startDate ?? new Date()}
                                    mode="date"
                                    display={Platform.OS === "ios" ? "spinner" : "default"}
                                    onChange={onStartDateChange}
                                />
                            )}

                            <Pressable onPress={() => setShowEndDatePicker(true)}>
                                <View pointerEvents="none">
                                    <Input
                                        value={endDate ? endDate.toLocaleDateString() : ""}
                                        placeholder="End date"
                                        borderColor={submitted && !endDate ? colors.danger : undefined}
                                    />
                                </View>
                            </Pressable>

                            {showEndDatePicker && (
                                <DateTimePicker
                                    value={endDate ?? new Date()}
                                    mode="date"
                                    display={Platform.OS === "ios" ? "spinner" : "default"}
                                    onChange={onEndDateChange}
                                    minimumDate={startDate ?? undefined}
                                />
                            )}
                        </YStack>
                    </Card>

                    {showError && (
                        <SizableText color={colors.danger} size="$3">
                            Please fill in all fields before saving.
                        </SizableText>
                    )}

                    <Button
                        size="$5"
                        backgroundColor={colors.primary}
                        disabled={!isFormValid || saving}
                        opacity={!isFormValid || saving ? 0.6 : 1}
                        onPress={handleSubmit}
                    >
                        <Button.Text fontWeight="bold" color={colors.white}>
                            {saving ? "Saving..." : "Create Journey"}
                        </Button.Text>
                    </Button>
                </YStack>
            </ScrollView>

            <SelectModal
                visible={showShipTypeDropdown}
                onClose={() => setShowShipTypeDropdown(false)}
                title="Select Ship Type"
                options={shipTypes.map((shipType) => ({
                    id: shipType.id,
                    label: shipType.shipType,
                    value: shipType,
                }))}
                selectedValue={
                    selectedShipType
                        ? {
                            id: selectedShipType.id,
                            label: selectedShipType.shipType,
                            value: selectedShipType,
                        }
                        : undefined
                }
                onSelect={(option) => setSelectedShipType(option.value)}
            />


        </KeyboardAvoidingView>
    );
}

export default CreateJourneyPage;