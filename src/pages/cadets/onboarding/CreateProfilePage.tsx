import { colors } from "@/src/constants/style";
import {
    Button,
    Card,
    Input,
    SizableText,
    View,
    YStack,
    XStack,
    RadioGroup,
    Label,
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
import { toast } from "sonner-native";
import { Institution } from "@/src/models/Institution";
import PhoneInput from "react-native-phone-number-input";
import { SelectModal } from "@/src/components/SelectModal";
import {Role} from "@/src/models/Role";

function CreateProfilePage() {
    const database = useDatabase();

    const [name, setName] = useState("");
    const [street, setStreet] = useState("");
    const [city, setCity] = useState("");
    const [postalCode, setPostalCode] = useState("");
    const [country, setCountry] = useState("");
    const [birthdate, setBirthdate] = useState<Date | null>(null);
    const [seafarersBookNr, setSeafarersBookNr] = useState("");
    const [emailAddress, setEmailAddress] = useState("");
    const [phoneNumber, setPhoneNumber] = useState("");
    const [institution, setInstitution] = useState("");
    const [role, setRole] = useState("cadet");
    const [photoUri, setPhotoUri] = useState<string | null>(null);

    const [showDatePicker, setShowDatePicker] = useState(false);
    const [showInstitutionDropdown, setShowInstitutionDropdown] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [saving, setSaving] = useState(false);

    const pickImage = async () => {
        const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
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
        const isSeafarersBookRequired = role !== Role.hydrographyStudent;
        return Boolean(
            name.trim() &&
            street.trim() &&
            city.trim() &&
            postalCode.trim() &&
            country.trim() &&
            birthdate &&
            emailAddress.trim() &&
            phoneNumber.trim() &&
            role.trim() &&
            institution.trim() &&
            photoUri &&
            (!isSeafarersBookRequired || seafarersBookNr.trim())
        );
    }, [
        name,
        street,
        city,
        postalCode,
        country,
        birthdate,
        seafarersBookNr,
        emailAddress,
        phoneNumber,
        role,
        institution,
        photoUri,
    ]);

    const handleSubmit = async () => {
        setSubmitted(true);
        if (!isFormValid || saving) return;

        setSaving(true);
        try {
            const fullAddress = `${street}, ${city}, ${postalCode}, ${country}`;

            await database.write(async () => {
                await database
                    .get<UserInformation>("user_informations")
                    .create((user) => {
                        user.name = name;
                        user.address = fullAddress;
                        user.birthdate = birthdate!;
                        user.seafarersBookNr = role === Role.hydrographyStudent ? "" : seafarersBookNr;
                        user.profilePhotoUri = photoUri!;
                        user.email_address = emailAddress;
                        user.phone_number = phoneNumber;
                        user.role = role;
                        user.institution = institution;
                        user.createdAt = new Date();
                        user.updatedAt = new Date();
                    });
            });
            toast.success("Profile saved successfully!");
        } catch (error) {
            console.error(error);
            toast.error("Failed to save profile.");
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
                <YStack marginTop="$8" padding="$4" gap="$5">
                    <SizableText size="$9" fontWeight="800" color={colors.primary}>
                        Create User Profile
                    </SizableText>

                    <Card padding="$3.5" borderRadius="$6" backgroundColor={colors.white}>
                        <XStack alignItems="center" justifyContent="center">
                            <RadioGroup onValueChange={setRole} value={role}>
                                <XStack gap="$3" alignItems="center">
                                    {Object.entries(Role).map(([key, value]) => (
                                        <XStack key={key} gap="$1" alignItems="center">
                                            <RadioGroup.Item value={value} id={value}>
                                                <RadioGroup.Indicator backgroundColor={colors.primary} borderRadius="$99" />
                                            </RadioGroup.Item>
                                            <Label htmlFor={value}>
                                                <SizableText size="$4" fontWeight="bold">
                                                    {value}
                                                </SizableText>
                                            </Label>
                                        </XStack>
                                    ))}
                                </XStack>
                            </RadioGroup>
                        </XStack>
                    </Card>



                    {/* Personal Information */}
                    <Card padding="$3.5" borderRadius="$6" backgroundColor={colors.white}>
                        <YStack gap="$3">
                            <SizableText size="$6" fontWeight="700">Personal Information</SizableText>
                            <Input
                                value={name}
                                onChangeText={setName}
                                placeholder="Full name"
                                borderColor={submitted && !name ? colors.danger : undefined}
                            />
                            <Input
                                value={emailAddress}
                                onChangeText={setEmailAddress}
                                placeholder="Email address"
                                borderColor={submitted && !emailAddress ? colors.danger : undefined}
                            />
                            {role != Role.supervisor && (
                                <SizableText size="$2" color={colors.secondary}>💡 Use your school email address.</SizableText>
                            )}
                            <PhoneInput
                                defaultCode="BE"
                                value={phoneNumber}
                                onChangeFormattedText={setPhoneNumber}
                                containerStyle={{
                                    width: "100%",
                                    height: 44,
                                    borderWidth: 1,
                                    borderRadius: 8,
                                    borderColor: submitted && !phoneNumber ? colors.danger : colors.accent,
                                    backgroundColor: colors.white,
                                    overflow: "hidden",
                                }}
                                textContainerStyle={{
                                    backgroundColor: colors.background,
                                    paddingVertical: 0,
                                    height: "100%",
                                }}
                                textInputStyle={{
                                    fontSize: 16,
                                    height: "100%",
                                    margin: 0,
                                    padding: 0,
                                    color: colors.textPrimary,
                                }}
                                codeTextStyle={{
                                    fontSize: 16,
                                    color: colors.textPrimary,
                                }}
                                flagButtonStyle={{
                                    paddingLeft: 8,
                                }}
                            />
                            <Pressable onPress={() => setShowDatePicker(true)}>
                                <View pointerEvents="none">
                                    <Input
                                        value={birthdate ? birthdate.toLocaleDateString() : ""}
                                        placeholder="Birthdate"
                                        borderColor={submitted && !birthdate ? colors.danger : undefined}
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
                            <SizableText size="$6" fontWeight="700">Address</SizableText>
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
                                    borderColor={submitted && !postalCode ? colors.danger : undefined}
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

                            <SizableText size="$6" fontWeight="700">Seafarer Details</SizableText>

                            {role != "hydrography student" && (
                                <Input
                                    value={seafarersBookNr}
                                    onChangeText={setSeafarersBookNr}
                                    placeholder="Seafarer's book number"
                                    borderColor={submitted && !seafarersBookNr && role !== Role.hydrographyStudent ? colors.danger : undefined}
                                />
                            )}

                            {role === "supervisor" ? (
                                <Input
                                    value={institution}
                                    onChangeText={setInstitution}
                                    placeholder="Company"
                                    borderColor={submitted && !institution ? colors.danger : undefined}
                                />

                            ) : (
                                <Pressable onPress={() => setShowInstitutionDropdown(true)}>
                                    <View pointerEvents="none">
                                        <Input
                                            value={institution}
                                            placeholder="Select institution"
                                            borderColor={submitted && !institution ? colors.danger : undefined}
                                        />
                                    </View>
                                </Pressable>
                            )}
                        </YStack>
                    </Card>

                    {/* Photo */}
                    <Card padding="$3.5" borderRadius="$6" backgroundColor={colors.white}>
                        <YStack gap="$3" alignItems="center">
                            <SizableText size="$6" fontWeight="700">Profile Photo</SizableText>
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

            {/* Institution Select Modal */}
            <SelectModal
                visible={showInstitutionDropdown}
                onClose={() => setShowInstitutionDropdown(false)}
                title="Select Institution"
                options={Object.values(Institution).map((inst) => ({
                    id: inst,
                    label: inst,
                    value: inst,
                }))}
                selectedValue={
                    institution
                        ? {
                            id: institution,
                            label: institution,
                            value: institution,
                        }
                        : undefined
                }
                onSelect={(option) => setInstitution(option.value)}
            />
        </KeyboardAvoidingView>
    );
}

export default CreateProfilePage;