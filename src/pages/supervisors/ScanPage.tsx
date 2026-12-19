import LoadingPage from "@/src/pages/LoadingPage";
import {Button, ScrollView, SizableText, View, XStack} from "tamagui";
import {colors, globalStyles} from "@/src/constants/style";
import { CameraView, useCameraPermissions } from "expo-camera";
import {useRef, useState} from "react";
import {scanPageStyle} from "@/src/constants/scan-page.style";
import {Ionicons} from "@expo/vector-icons";
import {useNavigation} from "@react-navigation/native";
import {NativeStackNavigationProp} from "@react-navigation/native-stack";
import {SupervisorMainStackParamList} from "@/src/navigation/SupervisorMainStack";

function ScanPage() {
    const [permission, requestPermission] = useCameraPermissions();
    const [scannedData, setScannedData] = useState<string | null>(null);
    const navigation = useNavigation<NativeStackNavigationProp<SupervisorMainStackParamList>>();
    const hasScanned = useRef(false);

    const handleBarcodeScanned = (data: string) => {
        if (!hasScanned.current) {
            hasScanned.current = true;
            setScannedData(data);

            navigation.navigate("CaptainFeedbackPage", {scannedPayload: data})
        }
    }

    if (!permission) {
        return <LoadingPage />;
    }

    if (!permission.granted) {
        return (
            <View style={globalStyles.centeredContainer}>
                <SizableText
                    size={"$6"}
                    fontWeight={"normal"}
                    color={colors.primary}
                    textAlign="center"
                    marginBottom={"$4"}
                >
                    Camera access is needed to scan QR codes
                </SizableText>
                <Button onPress={requestPermission}>Grant Permission</Button>
            </View>
        );
    }

    return (
        <ScrollView
            contentContainerStyle={globalStyles.scrollContent}
            backgroundColor={colors.background}
        >
            <XStack width="100%" justifyContent="flex-start" marginTop={20}>
                <Button onPress={() => navigation.goBack()}>
                    <Ionicons name="arrow-back" size={24} color={colors.primary} />
                </Button>
            </XStack>

            <SizableText
                    size={"$9"}
                    fontWeight={"bold"}
                    color={colors.primary}

                >
                    Scan QR Code
                </SizableText>

            <SizableText
                size={"$4"}
                color={colors.primary}
                opacity={0.5}
                marginBottom={"$6"}
            >
                Point your camera at a QR code
            </SizableText>

            <View style={scanPageStyle.frameOuter}>
                <View style={[scanPageStyle.corner, scanPageStyle.topLeft]} />
                <View style={[scanPageStyle.corner, scanPageStyle.topRight]} />
                <View style={[scanPageStyle.corner, scanPageStyle.bottomLeft]} />
                <View style={[scanPageStyle.corner, scanPageStyle.bottomRight]} />

                <CameraView
                    style={scanPageStyle.camera}
                    onBarcodeScanned={({ data }) => handleBarcodeScanned(data)}
                    barcodeScannerSettings={{ barcodeTypes: ["qr"] }}
                />
            </View>

            {scannedData ? (
                <View style={scanPageStyle.resultContainer}>
                    <SizableText size={"$3"} color={colors.primary} opacity={0.5} marginBottom={"$1"}>
                        Scanned result
                    </SizableText>
                    <SizableText size={"$5"} color={colors.primary} textAlign="center">
                        {scannedData}
                    </SizableText>
                </View>
            ) : (
                <View style={scanPageStyle.resultContainer}>
                    <SizableText size={"$4"} color={colors.primary} opacity={0.3}>
                        No code scanned yet
                    </SizableText>
                </View>
            )}
        </ScrollView>
    );
}


export default ScanPage;