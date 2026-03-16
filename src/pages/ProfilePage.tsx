import { colors, globalStyles } from "@/src/constants/style";
import {
    Card,
    SizableText,
    View,
    YStack,
    XStack,
    Spinner, Button,
} from "tamagui";
import {Alert, DevSettings, Image, ScrollView} from "react-native";
import {
    User,
    Mail,
    Phone,
    MapPin,
    Calendar,
    BookOpen,
    GraduationCap,
    Anchor, Ship, Building2,
} from "@tamagui/lucide-icons";
import { useEffect, useState } from "react";
import { useDatabase } from "@nozbe/watermelondb/hooks";
import UserInformation from "@/src/models/UserInformation";
import Navbar from "@/src/components/Navbar";
import {useNavigation} from "@react-navigation/native";
import InfoRow from "@/src/components/cadets/profile/InfoRow";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {toast} from "sonner-native";
import {Role} from "@/src/models/Role";

function ProfilePage() {
    const database = useDatabase();
    const [user, setUser] = useState<UserInformation | null>(null);
    const [loading, setLoading] = useState(true);
    const navigation = useNavigation();

    useEffect(() => {
        const subscription = database
            .get<UserInformation>("user_informations")
            .query()
            .observe()
            .subscribe((records) => {
                setUser(records[0] ?? null);
                setLoading(false);
            });

        return () => subscription.unsubscribe();
    }, [database]);

    const handleResetDatabase = async () => {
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
                    onPress: async () => {
                        try {
                            await database.write(async () => {
                                await database.unsafeResetDatabase();
                            });
                            await AsyncStorage.clear();
                            DevSettings.reload();
                        } catch (e) {
                            console.error("Reset failed:", e);
                            toast.error("Failed to reset database.");
                        }
                    },
                    style: "destructive",
                },
            ]
        );
    };


    const iconColor = colors.primary;
    const iconSize = 18;

    const formattedBirthdate =
        user?.birthdate
            ? new Date(user.birthdate).toLocaleDateString("en-GB", {
                  day: "2-digit",
                  month: "long",
                  year: "numeric",
              })
            : "—";

    if (loading) {
        return (
            <View flex={1} backgroundColor={colors.background} alignItems="center" justifyContent="center">
                <Spinner size="large" color={colors.primary} />
            </View>
        );
    }

    if (!user) {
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
        <ScrollView
            style={{ flex: 1}}
            contentContainerStyle={{ paddingTop: 48, paddingBottom: 96 }}
        >
            <YStack padding="$4" gap="$5">
                <SizableText size="$9" fontWeight="800" color={colors.primary}>
                    My Profile
                </SizableText>

                <Card padding="$4" borderRadius="$6" backgroundColor={colors.white}>
                    <YStack alignItems="center" gap="$3">
                        {user.profilePhotoUri ? (
                            <Image
                                source={{ uri: user.profilePhotoUri }}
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
                                {user.name}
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
                    </YStack>
                </Card>

                {/* Contact Information */}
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

                {/* Personal Details */}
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

                {/* Seafarer Details */}
                <Card padding="$3.5" borderRadius="$6" backgroundColor={colors.white}>
                    <YStack gap="$2">
                        <SizableText size="$6" fontWeight="700" color={colors.textPrimary} marginBottom="$1">
                            Seafarer Details
                        </SizableText>

                        {user.role !== Role.hydrographyStudent &&
                            <>
                                <InfoRow
                                    icon={<BookOpen size={iconSize} color={iconColor}/>}
                                    label="Seafarer's Book Nr."
                                    value={user.seafarersBookNr}
                                />
                                <View style={globalStyles.divider}/>
                            </>
                        }

                        {user.role === Role.cadet.toString() ?

                            <InfoRow
                                icon={<GraduationCap size={iconSize} color={iconColor} />}
                                label={"Institution"}
                                value={user.institution}
                            />
                            :
                            <InfoRow
                                icon={<Building2 size={iconSize} color={iconColor} />}
                                label={"Company"}
                                value={user.institution}
                            />
                        }


                    </YStack>
                </Card>


                {user.role == Role.cadet.toString() &&  <Button
                    size="$5"
                    backgroundColor={colors.primary}
                    onPress={() => navigation.navigate("Journeys")}
                    icon={<Ship color={colors.white} size={iconSize}/>}
                >
                    <Button.Text fontWeight="bold" color={colors.white}>
                        Journeys
                    </Button.Text>
                </Button>}


                <Button
                    size="$5"
                    backgroundColor={colors.danger}
                    onPress={handleResetDatabase}
                >
                    <Button.Text fontWeight="bold" color={colors.white}>
                        Reset database
                    </Button.Text>
                </Button>

            </YStack>
        </ScrollView>
            <Navbar currentRoute={"Profile"}  />
        </View>
    );
}

export default ProfilePage;
