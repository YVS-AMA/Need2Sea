import {Dimensions, Modal, StatusBar, StyleSheet, TouchableOpacity} from "react-native";
import {useCallback, useState} from "react";
import {CameraView, useCameraPermissions} from "expo-camera";
import {SizableText, View} from "tamagui";
import {colors} from "@/src/constants/style";
import {ScanLine, X} from "@tamagui/lucide-icons";
import feedbackScannerCadetStyle from "@/src/constants/cadet/cadet-qr-feedback.style";


const { width, height } = Dimensions.get("window");

interface QRScannerModalProps {
    visible: boolean;
    onClose: () => void;
    onScan: (data: string) => void;
}

function QRScannerModal({ visible, onClose, onScan }: QRScannerModalProps) {
    const [permission, requestPermission] = useCameraPermissions();
    const [scanned, setScanned] = useState(false);

    const handleBarCodeScanned = useCallback(
        ({ data }: { data: string }) => {
            if (scanned) return;
            setScanned(true);
            onScan(data);
        },
        [scanned, onScan]
    );

    const handleClose = useCallback(() => {
        setScanned(false);
        onClose();
    }, [onClose]);

    if (!permission) {
        return null;
    }

    return (
        <Modal visible={visible} animationType="slide" presentationStyle="fullScreen" statusBarTranslucent
               onRequestClose={handleClose}>
            <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />

            {!permission.granted ? (
                <View style={feedbackScannerCadetStyle.permissionContainer}>
                    <SizableText style={feedbackScannerCadetStyle.permissionTitle}>
                        Camera Permission Required
                    </SizableText>
                    <SizableText style={feedbackScannerCadetStyle.permissionText}>
                        We need camera access to scan your captain's QR code.
                    </SizableText>
                    <TouchableOpacity style={feedbackScannerCadetStyle.permissionButton}
                                      onPress={requestPermission} activeOpacity={0.82}>
                        <SizableText style={feedbackScannerCadetStyle.permissionButtonText}>
                            Grant Permission
                        </SizableText>
                    </TouchableOpacity>
                    <TouchableOpacity style={feedbackScannerCadetStyle.cancelLink} onPress={handleClose}>
                        <SizableText style={feedbackScannerCadetStyle.cancelLinkText}>Cancel</SizableText>
                    </TouchableOpacity>
                </View>
            ) : (
                <View style={feedbackScannerCadetStyle.container}>
                    <CameraView
                        style={StyleSheet.absoluteFill}
                        facing="back"
                        barcodeScannerSettings={{ barcodeTypes: ["qr"] }}
                        onBarcodeScanned={scanned ? undefined : handleBarCodeScanned}
                    />

                    <View style={feedbackScannerCadetStyle.overlay} pointerEvents="none">
                        <View
                            style={[
                                feedbackScannerCadetStyle.dimSection,
                                { height: (height - 240) / 2 },
                            ]}
                        />
                        <View style={[feedbackScannerCadetStyle.middleRow, { height: 240 }]}>
                            <View style={[feedbackScannerCadetStyle.dimSection, { width: (width - 240) / 2 }]} />
                            <View style={feedbackScannerCadetStyle.clearFrame}>
                                <View style={[feedbackScannerCadetStyle.corner,
                                    feedbackScannerCadetStyle.topLeft]} />
                                <View style={[feedbackScannerCadetStyle.corner,
                                    feedbackScannerCadetStyle.topRight]} />
                                <View style={[feedbackScannerCadetStyle.corner,
                                    feedbackScannerCadetStyle.bottomLeft]} />
                                <View style={[feedbackScannerCadetStyle.corner,
                                    feedbackScannerCadetStyle.bottomRight]} />
                            </View>
                            <View style={[feedbackScannerCadetStyle.dimSection, { width: (width - 240) / 2 }]} />
                        </View>
                        <View style={feedbackScannerCadetStyle.dimSection} />
                    </View>

                    <View style={feedbackScannerCadetStyle.header}>
                        <TouchableOpacity
                            style={feedbackScannerCadetStyle.closeBtn}
                            onPress={handleClose}
                            activeOpacity={0.8}
                        >
                            <X size={20} color={colors.white} />
                        </TouchableOpacity>
                        <SizableText style={feedbackScannerCadetStyle.headerTitle}>
                            Scan QR Code
                        </SizableText>
                        <View style={{ width: 40 }} />
                    </View>

                    <View style={feedbackScannerCadetStyle.hint}>
                        <ScanLine size={16} color="rgba(255,255,255,0.8)" />
                        <SizableText style={feedbackScannerCadetStyle.hintText}>
                            {scanned
                                ? "Processing..."
                                : "Align the QR code within the frame"}
                        </SizableText>
                    </View>
                </View>
            )}
        </Modal>
    );
}

export default QRScannerModal;