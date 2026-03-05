import { colors } from "@/src/constants/style";
import {
    Button,
    Card,
    Input,
    SizableText,
    View,
    YStack,
    XStack,
} from "tamagui";
import { useState, useMemo } from "react";
import {
    Image,
    KeyboardAvoidingView,
    Platform,
    Pressable,
    ScrollView,
} from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import { useDatabase } from "@nozbe/watermelondb/hooks";
import UserInformation from "@/src/models/UserInformation";
import * as ImagePicker from "expo-image-picker";
import * as LocalAuthentication from "expo-local-authentication";
import { toast } from "sonner-native";

function ProfileCreationPage() {
    const database = useDatabase();

    const [studentName, setStudentName] = useState("");
    const [street, setStreet] = useState("");
    const [city, setCity] = useState("");
    const [postalCode, setPostalCode] = useState("");
    const [country, setCountry] = useState("");
    const [birthdate, setBirthdate] = useState<Date | null>(null);
    const [seafarersBookNr, setSeafarersBookNr] = useState("");
    const [photoUri, setPhotoUri] = useState<string | null>(null);

    const [showDatePicker, setShowDatePicker] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [saving, setSaving] = useState(false);

    const pickImage = async () => {
        const permission =
            await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (!permission.granted) {
            toast.error("Photo permission is required.");
            return;
        }

        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ["images"],
            allowsEditing: true,
            aspect: [1, 1],
            quality: 0.8,
        });

        if (!result.canceled) {
            setPhotoUri(result.assets[0].uri);
        }
    };

    const onDateChange = (_: any, selectedDate?: Date) => {
        if (Platform.OS !== "ios") {
            setShowDatePicker(false);
        }
        if (selectedDate) {
            setBirthdate(selectedDate);
        }
    };

    const isFormValid = useMemo(() => {
        return Boolean(
            studentName.trim() &&
            street.trim() &&
            city.trim() &&
            postalCode.trim() &&
            country.trim() &&
            birthdate &&
            seafarersBookNr.trim() &&
            photoUri
        );
    }, [
        studentName,
        street,
        city,
        postalCode,
        country,
        birthdate,
        seafarersBookNr,
        photoUri,
    ]);

    const handleSubmit = async () => {
        setSubmitted(true);
        if (!isFormValid || saving) return;

        // Authenticate before saving the profile
        const hasHardware = await LocalAuthentication.hasHardwareAsync();
        const isEnrolled = await LocalAuthentication.isEnrolledAsync();

        if (hasHardware && isEnrolled) {
            const result = await LocalAuthentication.authenticateAsync({
                promptMessage: "Authenticate to save your profile",
                fallbackLabel: "Use passcode",
                cancelLabel: "Cancel",
            });

            if (!result.success) return; // silently abort — user cancelled or failed
        }

        setSaving(true);
        try {
            const fullAddress = `${street}, ${city}, ${postalCode}, ${country}`;

            await database.write(async () => {
                await database
                    .get<UserInformation>("user_informations")
                    .create((user) => {
                        user.studentName = studentName;
                        user.address = fullAddress;
                        user.birthdate = birthdate!;
                        user.seafarersBookNr = seafarersBookNr;
                        user.profilePhotoUri = photoUri!;
                        user.createdAt = new Date();
                        user.updatedAt = new Date();
                    });
            });
            toast.success("Profile saved successfully!");
        } catch (error) {
            console.error(error);
            toast.error( "Failed to save profile.");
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
            <ScrollView contentContainerStyle={{ paddingBottom: 48 }}>
                <YStack padding="$4" gap="$5">
                    <SizableText size="$9" fontWeight="800" color={colors.primary}>
                        Create User Profile
                    </SizableText>

                    {/* Personal Information */}
                    <Card padding="$3.5" borderRadius="$6" backgroundColor={colors.white}>
                        <YStack gap="$3">
                            <SizableText size="$6" fontWeight="700">
                                Personal Information
                            </SizableText>

                            <Input
                                value={studentName}
                                onChangeText={setStudentName}
                                placeholder="Full name"
                                borderColor={
                                    submitted && !studentName ? colors.danger : undefined
                                }
                            />

                            <Pressable onPress={() => setShowDatePicker(true)}>
                                <View pointerEvents="none">
                                    <Input
                                        value={
                                            birthdate
                                                ? birthdate.toLocaleDateString()
                                                : ""
                                        }
                                        placeholder="Birthdate"
                                        borderColor={
                                            submitted && !birthdate ? colors.danger : undefined
                                        }
                                    />
                                </View>
                            </Pressable>

                            {showDatePicker && (
                                <DateTimePicker
                                    value={birthdate ?? new Date()}
                                    mode="date"
                                    display={Platform.OS === "ios" ? "spinner" : "default"}
                                    onChange={onDateChange}
                                    maximumDate={new Date(new Date().setFullYear(new Date().getFullYear() - 16))}
                                />
                            )}
                        </YStack>
                    </Card>

                    {/* Address */}
                    <Card padding="$3.5" borderRadius="$6" backgroundColor={colors.white}>
                        <YStack gap="$3">
                            <SizableText size="$6" fontWeight="700">
                                Address
                            </SizableText>

                            <Input
                                value={street}
                                onChangeText={setStreet}
                                placeholder="Street"
                                borderColor={submitted && !street ? colors.danger : undefined}
                            />

                            <XStack gap="$3">
                                <Input
                                    flex={1}
                                    value={city}
                                    onChangeText={setCity}
                                    placeholder="City"
                                    borderColor={submitted && !city ? colors.danger : undefined}
                                />
                                <Input
                                    flex={1}
                                    value={postalCode}
                                    onChangeText={setPostalCode}
                                    placeholder="Postal code"
                                    borderColor={
                                        submitted && !postalCode ? colors.danger : undefined
                                    }
                                />
                            </XStack>

                            <Input
                                value={country}
                                onChangeText={setCountry}
                                placeholder="Country"
                                borderColor={submitted && !country ? colors.danger : undefined}
                            />
                        </YStack>
                    </Card>

                    {/* Seafarer Details */}
                    <Card padding="$3.5" borderRadius="$6" backgroundColor={colors.white}>
                        <YStack gap="$3">
                            <SizableText size="$6" fontWeight="700">
                                Seafarer Details
                            </SizableText>

                            <Input
                                value={seafarersBookNr}
                                onChangeText={setSeafarersBookNr}
                                placeholder="Seafarer's book number"
                                borderColor={
                                    submitted && !seafarersBookNr ? colors.danger : undefined
                                }
                            />
                        </YStack>
                    </Card>

                    {/* Photo */}
                    <Card padding="$3.5" borderRadius="$6" backgroundColor={colors.white}>
                        <YStack gap="$3" alignItems="center">
                            <SizableText size="$6" fontWeight="700">
                                Profile Photo
                            </SizableText>

                            <Pressable onPress={pickImage}>
                                {photoUri ? (
                                    <Image
                                        source={{ uri: photoUri }}
                                        style={{ width: 120, height: 120, borderRadius: 60 }}
                                    />
                                ) : (
                                    <View
                                        width={120}
                                        height={120}
                                        borderRadius={60}
                                        borderWidth={1}
                                        borderColor={colors.border}
                                        alignItems="center"
                                        justifyContent="center"
                                    >
                                        <SizableText size="$3" color={colors.secondary}>
                                            Add photo
                                        </SizableText>
                                    </View>
                                )}
                            </Pressable>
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
                            {saving ? "Saving..." : "Save Profile"}
                        </Button.Text>
                    </Button>
                </YStack>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

export default ProfileCreationPage;