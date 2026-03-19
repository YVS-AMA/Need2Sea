import useCadetFeedback from "@/src/hooks/cadets/useCadetFeedback";
import React from "react";
import {SafeAreaView} from "react-native-safe-area-context";
import {ActivityIndicator, StatusBar, TouchableOpacity} from "react-native";
import QRScannerModal from "@/src/components/cadets/feedback/QRScannerModal";
import {ScrollView, SizableText, View, XStack} from "tamagui";
import {colors} from "@/src/constants/style";
import ScanPromptCard from "@/src/components/cadets/feedback/ScanPromptCard";
import FeedbackErrorCard from "@/src/components/cadets/feedback/FeedbackErrorCard";
import FeedbackResultCard from "@/src/components/cadets/feedback/FeedbackResultCard";
import FeedbackHistoryList from "@/src/components/cadets/feedback/FeedbackHistoryList";
import cadetFeedbackStyle from "@/src/constants/cadet/cadet-feedback.style";
import {Ionicons} from "@expo/vector-icons";
import {useNavigation} from "@react-navigation/native";
import {NativeStackNavigationProp} from "@react-navigation/native-stack";
import {CadetMainStackParamList} from "@/src/navigation/CadetMainStack";

const DEVICE_ID = "current-device-id";

function CadetFeedbackPage() {
    const {status, error, result, pastFeedback, isLoadingHistory, handleScan, startScanning, reset
    } = useCadetFeedback(DEVICE_ID);

    const isScannerOpen = status === "scanning";
    const isProcessing = status === "processing";

    const navigation = useNavigation<NativeStackNavigationProp<CadetMainStackParamList>>();
    return (
        <SafeAreaView style={cadetFeedbackStyle.safe}>
            <StatusBar barStyle="dark-content" />

            <QRScannerModal visible={isScannerOpen} onClose={reset} onScan={handleScan}/>

            <ScrollView style={cadetFeedbackStyle.scroll} contentContainerStyle={cadetFeedbackStyle.scrollContent}
                        showsVerticalScrollIndicator={false}
            >
                <View style={cadetFeedbackStyle.heroGradientWrapper}>
                    <XStack alignItems="center" justifyContent="space-between" marginBottom={16}>
                        <TouchableOpacity style={cadetFeedbackStyle.backButton}
                                          onPress={() => navigation.navigate("Home")} activeOpacity={0.75}>
                            <Ionicons name="arrow-back" size={18} color={colors.primary}/>
                        </TouchableOpacity>

                        <View style={cadetFeedbackStyle.overlinePill}>
                            <Ionicons name="time-outline" size={12} color={colors.secondary}/>
                            <SizableText style={cadetFeedbackStyle.overline}>
                                Captain Review
                            </SizableText>
                        </View>
                    </XStack>

                    <SizableText style={cadetFeedbackStyle.heroTitle}>
                        Feedback
                    </SizableText>

                    <SizableText style={cadetFeedbackStyle.heroSub}>
                        Scan your captain's QR code to receive your task assessment.
                    </SizableText>
                </View>

                {isProcessing && (
                    <View style={[cadetFeedbackStyle.scanCard, { padding: 32, alignItems: "center" }]}>
                        <ActivityIndicator size="large" color={colors.primary} />
                        <SizableText style={{ marginTop: 14, color: colors.textSecondary, fontSize: 14 }}>
                            Processing feedback...
                        </SizableText>
                    </View>
                )}

                {status === "idle" && (
                    <ScanPromptCard onScanPress={startScanning} />
                )}

                {status === "error" && error && (
                    <FeedbackErrorCard message={error} onRetry={reset} />
                )}

                {status === "success" && result && (
                    <FeedbackResultCard result={result} onScanAgain={reset} />
                )}

                <FeedbackHistoryList items={pastFeedback} isLoading={isLoadingHistory}/>
            </ScrollView>

        </SafeAreaView>
    );
}

export default CadetFeedbackPage;