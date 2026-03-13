import {PermissionResponse} from "expo-image-picker";
import {colors} from "@/src/constants/style";
import {Button, XStack, YStack, SizableText, View, Spinner} from "tamagui";
import {ArrowLeft} from "@tamagui/lucide-icons";
import {CameraView} from "expo-camera";

interface StudentScanFrameProps {
    permission: PermissionResponse | null,
    requestPermission: () => void,
    isProcessing: boolean,
    onScan: (data: string) => void,
    onGoBack: () => void,
}

function StudentScanFrame({permission, requestPermission, isProcessing, onScan, onGoBack}: StudentScanFrameProps) {
    if (!permission) return <YStack flex={1} backgroundColor={colors.background}/>;

    if (!permission.granted) {
        return (
            <YStack flex={1} backgroundColor={colors.background} padding="$4" justifyContent="center"
                    alignItems="center">
                <SizableText size="$6" textAlign="center" marginBottom="$4" fontWeight="bold"
                             color={colors.textPrimary}>
                    We need your camera to scan the Captain's feedback QR code.
                </SizableText>
                <Button backgroundColor={colors.primary} caretColor={colors.white} onPress={requestPermission}>
                    Grant Permission
                </Button>
            </YStack>
        )
    }

    return (
        <YStack flex={1} backgroundColor={colors.background}>
            <XStack padding="$4" paddingTop="$8" zIndex={10}>
                <Button circular icon={<ArrowLeft size={24} color={colors.textPrimary}/>} onPress={onGoBack}
                        backgroundColor={colors.glass.pill}/>
            </XStack>

            <YStack flex={1} alignItems="center" justifyContent="center" padding="$4">
                <SizableText size="$8" fontWeight="bold" color={colors.primary} marginBottom="$2" textAlign="center">
                    Scan Captain's Feedback
                </SizableText>
                <SizableText size="$4" color={colors.textSecondary} marginBottom="$6" textAlign="center">
                    Point your camera at the QR code on the captain's device to get your feedback on the task.
                </SizableText>

                <View width={280} height={280} borderRadius="$6"
                      overflow="hidden" borderColor={colors.accent}
                      borderWidth={4} backgroundColor={colors.textPrimary}
                >
                    {isProcessing ? (
                        <YStack flex={1} justifyContent="center" alignItems="center" backgroundColor="rgba(0,0,0,0.5)">
                            <Spinner size="large" color={colors.white}/>
                            <SizableText color={colors.white} marginTop="$4">
                                Processing Signature...
                            </SizableText>
                        </YStack>
                    ) : (
                        <CameraView style={{flex: 1}}
                                    onBarcodeScanned={({data}) => onScan(data)}
                                    barcodeScannerSettings={{barcodeTypes: ["qr"]}}
                        />
                    )}
                </View>
            </YStack>

        </YStack>
    )
}

export default StudentScanFrame;