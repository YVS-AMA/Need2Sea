import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useMemo, useState } from "react";
import {
    Alert,
    DevSettings,
    Image,
    Platform,
    Pressable,
    ScrollView,
} from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import * as ImagePicker from "expo-image-picker";
import { useNavigation } from "@react-navigation/native";
import { Model } from "@nozbe/watermelondb";
import { useDatabase } from "@nozbe/watermelondb/hooks";
import {
    Anchor,
    BookOpen,
    Building2,
    Calendar,
    GraduationCap,
    Mail,
    MapPin,
    Pencil,
    Phone,
    Save,
    Ship,
    User,
    X,
    LogOut,
} from "@tamagui/lucide-icons";
import {
    Button,
    Card,
    Input,
    Label,
    SizableText,
    Spinner,
    Text,
    View,
    XStack,
    YStack,
} from "tamagui";
import { toast } from "sonner-native";

import { colors, globalStyles } from "@/src/constants/style";
import UserInformation from "@/src/models/UserInformation";
import Navbar from "@/src/components/Navbar";
import InfoRow from "@/src/components/cadets/profile/InfoRow";
import { Role } from "@/src/models/Role";
import { Institution } from "@/src/models/Institution";
import { SelectModal } from "@/src/components/SelectModal";

type ProfileFormState = {
    name: string;
    emailAddress: string;
    phoneNumber: string;
    birthdate: Date | null;
    street: string;
    city: string;
    postalCode: string;
    country: string;
    seafarersBookNr: string;
    institution: string;
    photoUri: string | null;
};

const ACCOUNT_TABLES = [
    "user_informations",
    "journeys",
    "ship_information",
    "voyage",
    "task_attempts",
    "task_attempt_messages",
] as const;

const institutionOptions = Object.values(Institution).map((value) => ({
    id: value,
    label: value,
    value,
}));

function parseAddress(address: string) {
    const parts = address
        .split(",")
        .map((part) => part.trim())
        .filter(Boolean);

    return {
        street: parts[0] ?? "",
        city: parts[1] ?? "",
        postalCode: parts[2] ?? "",
        country: parts.slice(3).join(", "),
    };
}

function buildFormState(user: UserInformation): ProfileFormState {
    const parsedAddress = parseAddress(user.address);

    return {
        name: user.name,
        emailAddress: user.email_address,
        phoneNumber: user.phone_number,
        birthdate: user.birthdate ? new Date(user.birthdate) : null,
        street: parsedAddress.street,
        city: parsedAddress.city,
        postalCode: parsedAddress.postalCode,
        country: parsedAddress.country,
        seafarersBookNr: user.seafarersBookNr,
        institution: user.institution,
        photoUri: user.profilePhotoUri || null,
    };
}

function ProfileField({
    label,
    value,
    onChangeText,
    placeholder,
    keyboardType,
    error,
    disabled,
}: {
    label: string;
    value: string;
    onChangeText: (value: string) => void;
    placeholder: string;
    keyboardType?: "default" | "email-address" | "phone-pad" | "numeric";
    error?: boolean;
    disabled?: boolean;
}) {
    return (
        <YStack gap="$2">
            <Label color={colors.textSecondary} fontWeight="700">
                {label}
            </Label>
            <Input
                value={value}
                onChangeText={onChangeText}
                placeholder={placeholder}
                keyboardType={keyboardType}
                backgroundColor={disabled ? colors.background : colors.white}
                borderColor={error ? colors.danger : colors.border}
                color={colors.textPrimary}
                disabled={disabled}
            />
        </YStack>
    );
}

function ProfilePage() {
    const database = useDatabase();
    const navigation = useNavigation();

    const [user, setUser] = useState<UserInformation | null>(null);
    const [loading, setLoading] = useState(true);
    const [isEditing, setIsEditing] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [showDatePicker, setShowDatePicker] = useState(false);
    const [showInstitutionDropdown, setShowInstitutionDropdown] = useState(false);
    const [form, setForm] = useState<ProfileFormState | null>(null);

    useEffect(() => {
        const subscription = database
            .get<UserInformation>("user_informations")
            .query()
            .observe()
            .subscribe((records) => {
                const nextUser = records[0] ?? null;
                setUser(nextUser);
                setLoading(false);

                if (nextUser && !isEditing) {
                    setForm(buildFormState(nextUser));
                }
            });

        return () => subscription.unsubscribe();
    }, [database, isEditing]);

    const formattedBirthdate = useMemo(() => {
        if (!user?.birthdate) {
            return "—";
        }

        return new Date(user.birthdate).toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "long",
            year: "numeric",
        });
    }, [user]);

    const isSeafarersBookRequired = user?.role !== Role.hydrographyStudent;
    const isCadet = user?.role === Role.cadet;

    const isFormValid = Boolean(
        form &&
            form.name.trim() &&
            form.emailAddress.trim() &&
            form.phoneNumber.trim() &&
            form.birthdate &&
            form.street.trim() &&
            form.city.trim() &&
            form.postalCode.trim() &&
            form.country.trim() &&
            form.institution.trim() &&
            form.photoUri &&
            (!isSeafarersBookRequired || form.seafarersBookNr.trim())
    );

    const updateForm = (key: keyof ProfileFormState, value: string | Date | null) => {
        setForm((current) => {
            if (!current) {
                return current;
            }

            return {
                ...current,
                [key]: value,
            };
        });
    };

    const resetForm = () => {
        if (!user) {
            return;
        }

        setForm(buildFormState(user));
        setSubmitted(false);
        setShowDatePicker(false);
    };

    const handleStartEditing = () => {
        if (!user) {
            return;
        }

        setForm(buildFormState(user));
        setSubmitted(false);
        setIsEditing(true);
    };

    const handleCancelEditing = () => {
        resetForm();
        setIsEditing(false);
    };

    const handleDateChange = (_: unknown, selectedDate?: Date) => {
        if (Platform.OS !== "ios") {
            setShowDatePicker(false);
        }

        if (selectedDate) {
            updateForm("birthdate", selectedDate);
        }
    };

    const handlePickImage = async () => {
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
            updateForm("photoUri", result.assets[0].uri);
        }
    };

    const handleSaveProfile = async () => {
        setSubmitted(true);

        if (!user || !form || !isFormValid || isSaving) {
            return;
        }

        setIsSaving(true);

        try {
            const fullAddress = `${form.street.trim()}, ${form.city.trim()}, ${form.postalCode.trim()}, ${form.country.trim()}`;

            await database.write(async () => {
                await user.update((record) => {
                    record.name = form.name.trim();
                    record.email_address = form.emailAddress.trim();
                    record.phone_number = form.phoneNumber.trim();
                    record.birthdate = form.birthdate!;
                    record.address = fullAddress;
                    record.profilePhotoUri = form.photoUri!;
                    record.institution = form.institution.trim();
                    record.seafarersBookNr = isSeafarersBookRequired ? form.seafarersBookNr.trim() : "";
                    record.updatedAt = new Date();
                });
            });

            setIsEditing(false);
            setSubmitted(false);
            toast.success("Profile updated.");
        } catch (error) {
            console.error("Profile update failed:", error);
            toast.error("Failed to update profile.");
        } finally {
            setIsSaving(false);
        }
    };

    // There is no backend yet, so this device holds the only copy of the
    // training record. Removing the profile therefore deletes the record for
    // good; ask twice and say so plainly.
    const handleLogout = () => {
        Alert.alert(
            "Remove profile from this device?",
            "Your training record is only stored on this device. Removing the profile permanently deletes your " +
            "journeys, ship information, steering records and task sign-offs. This cannot be undone.",
            [
                {
                    text: "Cancel",
                    style: "cancel",
                },
                {
                    text: "Continue",
                    style: "destructive",
                    onPress: () => Alert.alert(
                        "Delete your training record?",
                        "Are you sure? There is no backup.",
                        [
                            { text: "Keep my record", style: "cancel" },
                            { text: "Delete permanently", style: "destructive", onPress: removeProfile },
                        ]
                    ),
                },
            ]
        );
    };

    const removeProfile = async () => {
        try {
            await database.write(async () => {
                const deletions: Model[] = [];

                for (const tableName of ACCOUNT_TABLES) {
                    const records = await database.get(tableName).query().fetch();
                    deletions.push(...records.map((record) => record.prepareDestroyPermanently()));
                }

                if (deletions.length > 0) {
                    await database.batch(...deletions);
                }
            });

            toast.success("Profile removed from this device.");
        } catch (error) {
            console.error("Removing profile failed:", error);
            toast.error("Could not remove the profile. Your record is unchanged.");
        }
    };

    const handleResetDatabase = () => {
        Alert.alert(
            "Confirm Reset",
            "Are you sure you want to reset the database? This action cannot be undone.",
            [
                {
                    text: "Cancel",
                    style: "cancel",
                },
                {
                    text: "Reset",
                    style: "destructive",
                    onPress: async () => {
                        try {
                            await database.write(async () => {
                                await database.unsafeResetDatabase();
                            });
                            // Re-seed the task catalogue on the next start.
                            await AsyncStorage.removeItem("has_seeded");
                            DevSettings.reload();
                        } catch (error) {
                            console.error("Reset failed:", error);
                            toast.error("Failed to reset database.");
                        }
                    },
                },
            ]
        );
    };

    const iconColor = colors.primary;
    const iconSize = 18;

    if (loading) {
        return (
            <View flex={1} backgroundColor={colors.background} alignItems="center" justifyContent="center">
                <Spinner size="large" color={colors.primary} />
            </View>
        );
    }

    if (!user || !form) {
        return (
            <View flex={1} backgroundColor={colors.background} alignItems="center" justifyContent="center">
                <SizableText size="$5" color={colors.secondary}>
                    No profile found.
                </SizableText>
            </View>
        );
    }

    return (
        <View style={{ flex: 1, backgroundColor: colors.background }}>
            <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingTop: 48, paddingBottom: 120 }}>
                <YStack padding="$4" gap="$5">
                    <XStack alignItems="center" justifyContent="space-between" gap="$3">
                        <SizableText size="$9" fontWeight="800" color={colors.primary}>
                            My Profile
                        </SizableText>

                        {!isEditing ? (
                            <Button
                                size="$4"
                                backgroundColor={colors.primary}
                                onPress={handleStartEditing}
                                icon={<Pencil size={16} color={colors.white} />}
                            >
                                <Button.Text fontWeight="700" color={colors.white}>
                                    Edit
                                </Button.Text>
                            </Button>
                        ) : (
                            <Button
                                size="$4"
                                backgroundColor={colors.white}
                                borderColor={colors.border}
                                borderWidth={1}
                                onPress={handleCancelEditing}
                                icon={<X size={16} color={colors.textPrimary} />}
                            >
                                <Button.Text fontWeight="700" color={colors.textPrimary}>
                                    Cancel
                                </Button.Text>
                            </Button>
                        )}
                    </XStack>

                    <Card padding="$4" borderRadius="$6" backgroundColor={colors.white}>
                        <YStack alignItems="center" gap="$3">
                            {form.photoUri ? (
                                <Image
                                    source={{ uri: form.photoUri }}
                                    style={{
                                        width: 110,
                                        height: 110,
                                        borderRadius: 55,
                                        borderWidth: 3,
                                        borderColor: colors.primary,
                                    }}
                                />
                            ) : (
                                <View
                                    width={110}
                                    height={110}
                                    borderRadius={55}
                                    borderWidth={2}
                                    borderColor={colors.border}
                                    alignItems="center"
                                    justifyContent="center"
                                    backgroundColor={colors.background}
                                >
                                    <User size={40} color={colors.secondary} />
                                </View>
                            )}

                            <YStack alignItems="center" gap="$1">
                                <SizableText size="$7" fontWeight="800" color={colors.textPrimary}>
                                    {isEditing ? form.name || "Your name" : user.name}
                                </SizableText>
                                <XStack
                                    paddingHorizontal="$3"
                                    paddingVertical="$1"
                                    borderRadius="$10"
                                    backgroundColor={colors.primary + "18"}
                                    alignItems="center"
                                    gap="$1.5"
                                >
                                    <Anchor size={13} color={colors.primary} />
                                    <SizableText
                                        size="$3"
                                        color={colors.primary}
                                        fontWeight="700"
                                        textTransform="capitalize"
                                    >
                                        {user.role}
                                    </SizableText>
                                </XStack>
                            </YStack>

                            {isEditing && (
                                <Button
                                    size="$4"
                                    backgroundColor={colors.background}
                                    onPress={handlePickImage}
                                >
                                    <Button.Text fontWeight="700" color={colors.primary}>
                                        Change Photo
                                    </Button.Text>
                                </Button>
                            )}
                        </YStack>
                    </Card>

                    {!isEditing ? (
                        <>
                            <Card padding="$3.5" borderRadius="$6" backgroundColor={colors.white}>
                                <YStack gap="$2">
                                    <SizableText size="$6" fontWeight="700" color={colors.textPrimary} marginBottom="$1">
                                        Contact Information
                                    </SizableText>
                                    <InfoRow
                                        icon={<Mail size={iconSize} color={iconColor} />}
                                        label="Email"
                                        value={user.email_address}
                                    />
                                    <View style={globalStyles.divider} />
                                    <InfoRow
                                        icon={<Phone size={iconSize} color={iconColor} />}
                                        label="Phone"
                                        value={user.phone_number}
                                    />
                                </YStack>
                            </Card>

                            <Card padding="$3.5" borderRadius="$6" backgroundColor={colors.white}>
                                <YStack gap="$2">
                                    <SizableText size="$6" fontWeight="700" color={colors.textPrimary} marginBottom="$1">
                                        Personal Details
                                    </SizableText>
                                    <InfoRow
                                        icon={<Calendar size={iconSize} color={iconColor} />}
                                        label="Date of Birth"
                                        value={formattedBirthdate}
                                    />
                                    <View style={globalStyles.divider} />
                                    <InfoRow
                                        icon={<MapPin size={iconSize} color={iconColor} />}
                                        label="Address"
                                        value={user.address}
                                    />
                                </YStack>
                            </Card>

                            <Card padding="$3.5" borderRadius="$6" backgroundColor={colors.white}>
                                <YStack gap="$2">
                                    <SizableText size="$6" fontWeight="700" color={colors.textPrimary} marginBottom="$1">
                                        Seafarer Details
                                    </SizableText>

                                    {user.role !== Role.hydrographyStudent && (
                                        <>
                                            <InfoRow
                                                icon={<BookOpen size={iconSize} color={iconColor} />}
                                                label="Seafarer's Book Nr."
                                                value={user.seafarersBookNr}
                                            />
                                            <View style={globalStyles.divider} />
                                        </>
                                    )}

                                    {user.role === Role.cadet ? (
                                        <InfoRow
                                            icon={<GraduationCap size={iconSize} color={iconColor} />}
                                            label="Institution"
                                            value={user.institution}
                                        />
                                    ) : (
                                        <InfoRow
                                            icon={<Building2 size={iconSize} color={iconColor} />}
                                            label="Company"
                                            value={user.institution}
                                        />
                                    )}
                                </YStack>
                            </Card>
                        </>
                    ) : (
                        <>
                            <Card padding="$3.5" borderRadius="$6" backgroundColor={colors.white}>
                                <YStack gap="$3">
                                    <SizableText size="$6" fontWeight="700" color={colors.textPrimary}>
                                        Contact Information
                                    </SizableText>
                                    <ProfileField
                                        label="Full name"
                                        value={form.name}
                                        onChangeText={(value) => updateForm("name", value)}
                                        placeholder="Full name"
                                        error={submitted && !form.name.trim()}
                                    />
                                    <ProfileField
                                        label="Email"
                                        value={form.emailAddress}
                                        onChangeText={(value) => updateForm("emailAddress", value)}
                                        placeholder="Email address"
                                        keyboardType="email-address"
                                        error={submitted && !form.emailAddress.trim()}
                                    />
                                    <ProfileField
                                        label="Phone"
                                        value={form.phoneNumber}
                                        onChangeText={(value) => updateForm("phoneNumber", value)}
                                        placeholder="Phone number"
                                        keyboardType="phone-pad"
                                        error={submitted && !form.phoneNumber.trim()}
                                    />
                                </YStack>
                            </Card>

                            <Card padding="$3.5" borderRadius="$6" backgroundColor={colors.white}>
                                <YStack gap="$3">
                                    <SizableText size="$6" fontWeight="700" color={colors.textPrimary}>
                                        Personal Details
                                    </SizableText>

                                    <YStack gap="$2">
                                        <Label color={colors.textSecondary} fontWeight="700">
                                            Birthdate
                                        </Label>
                                        <Pressable onPress={() => setShowDatePicker(true)}>
                                            <View pointerEvents="none">
                                                <Input
                                                    value={form.birthdate ? form.birthdate.toLocaleDateString() : ""}
                                                    placeholder="Birthdate"
                                                    borderColor={submitted && !form.birthdate ? colors.danger : colors.border}
                                                    color={colors.textPrimary}
                                                />
                                            </View>
                                        </Pressable>
                                    </YStack>

                                    {showDatePicker && (
                                        <DateTimePicker
                                            value={form.birthdate ?? new Date()}
                                            mode="date"
                                            display={Platform.OS === "ios" ? "spinner" : "default"}
                                            onChange={handleDateChange}
                                            maximumDate={new Date()}
                                        />
                                    )}

                                    <ProfileField
                                        label="Street"
                                        value={form.street}
                                        onChangeText={(value) => updateForm("street", value)}
                                        placeholder="Street"
                                        error={submitted && !form.street.trim()}
                                    />

                                    <XStack gap="$3">
                                        <View flex={1}>
                                            <ProfileField
                                                label="City"
                                                value={form.city}
                                                onChangeText={(value) => updateForm("city", value)}
                                                placeholder="City"
                                                error={submitted && !form.city.trim()}
                                            />
                                        </View>
                                        <View flex={1}>
                                            <ProfileField
                                                label="Postal code"
                                                value={form.postalCode}
                                                onChangeText={(value) => updateForm("postalCode", value)}
                                                placeholder="Postal code"
                                                error={submitted && !form.postalCode.trim()}
                                            />
                                        </View>
                                    </XStack>

                                    <ProfileField
                                        label="Country"
                                        value={form.country}
                                        onChangeText={(value) => updateForm("country", value)}
                                        placeholder="Country"
                                        error={submitted && !form.country.trim()}
                                    />
                                </YStack>
                            </Card>

                            <Card padding="$3.5" borderRadius="$6" backgroundColor={colors.white}>
                                <YStack gap="$3">
                                    <SizableText size="$6" fontWeight="700" color={colors.textPrimary}>
                                        Seafarer Details
                                    </SizableText>

                                    <ProfileField
                                        label="Role"
                                        value={user.role}
                                        onChangeText={() => undefined}
                                        placeholder="Role"
                                        disabled
                                    />

                                    {isSeafarersBookRequired && (
                                        <ProfileField
                                            label="Seafarer's Book Nr."
                                            value={form.seafarersBookNr}
                                            onChangeText={(value) => updateForm("seafarersBookNr", value)}
                                            placeholder="Seafarer's book number"
                                            error={submitted && !form.seafarersBookNr.trim()}
                                        />
                                    )}

                                    {isCadet ? (
                                        <YStack gap="$2">
                                            <Label color={colors.textSecondary} fontWeight="700">
                                                Institution
                                            </Label>
                                            <Pressable onPress={() => setShowInstitutionDropdown(true)}>
                                                <View pointerEvents="none">
                                                    <Input
                                                        value={form.institution}
                                                        placeholder="Select institution"
                                                        borderColor={submitted && !form.institution.trim() ? colors.danger : colors.border}
                                                        color={colors.textPrimary}
                                                    />
                                                </View>
                                            </Pressable>
                                        </YStack>
                                    ) : (
                                        <ProfileField
                                            label="Company"
                                            value={form.institution}
                                            onChangeText={(value) => updateForm("institution", value)}
                                            placeholder="Company"
                                            error={submitted && !form.institution.trim()}
                                        />
                                    )}

                                    {submitted && !form.photoUri && (
                                        <Text color={colors.danger} fontSize={13}>
                                            A profile photo is required.
                                        </Text>
                                    )}
                                </YStack>
                            </Card>

                            <Button
                                size="$5"
                                backgroundColor={colors.primary}
                                onPress={handleSaveProfile}
                                disabled={!isFormValid || isSaving}
                                opacity={!isFormValid || isSaving ? 0.6 : 1}
                                icon={<Save size={18} color={colors.white} />}
                            >
                                <Button.Text fontWeight="700" color={colors.white}>
                                    {isSaving ? "Saving..." : "Save changes"}
                                </Button.Text>
                            </Button>
                        </>
                    )}

                    {user.role === Role.cadet && (
                        <Button
                            size="$5"
                            backgroundColor={colors.primary}
                            onPress={() => navigation.navigate("Journeys" as never)}
                            icon={<Ship color={colors.white} size={iconSize} />}
                        >
                            <Button.Text fontWeight="bold" color={colors.white}>
                                Journeys
                            </Button.Text>
                        </Button>
                    )}

                    <Card padding="$3.5" borderRadius="$6" backgroundColor={colors.white}>
                        <YStack gap="$3">
                            <SizableText size="$6" fontWeight="700" color={colors.textPrimary}>
                                Account & Session
                            </SizableText>
                            <Text fontSize={14} color={colors.textSecondary} lineHeight={20}>
                                Your training record is stored only on this device. Removing the profile deletes it permanently.
                            </Text>

                            <Button
                                size="$5"
                                backgroundColor={colors.white}
                                borderColor={colors.danger}
                                borderWidth={1}
                                onPress={handleLogout}
                                icon={<LogOut size={18} color={colors.danger} />}
                            >
                                <Button.Text fontWeight="700" color={colors.danger}>
                                    Remove profile from this device
                                </Button.Text>
                            </Button>

                            {/* Developer tool only: wipes the whole database, including the task catalogue. */}
                            {__DEV__ && <Button
                                size="$5"
                                backgroundColor={colors.danger}
                                onPress={handleResetDatabase}
                            >
                                <Button.Text fontWeight="bold" color={colors.white}>
                                    Reset database (developer)
                                </Button.Text>
                            </Button>}
                        </YStack>
                    </Card>
                </YStack>
            </ScrollView>

            <SelectModal
                visible={showInstitutionDropdown}
                onClose={() => setShowInstitutionDropdown(false)}
                title="Select institution"
                options={institutionOptions}
                selectedValue={institutionOptions.find((option) => option.value === form.institution)}
                onSelect={(option) => updateForm("institution", option.value)}
            />

            <Navbar currentRoute="Profile" />
        </View>
    );
}

export default ProfilePage;
