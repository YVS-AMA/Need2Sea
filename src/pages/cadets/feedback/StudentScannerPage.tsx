import {useRef, useState} from "react";
import {useNavigation} from "@react-navigation/native";
import ScanResultCard, {ScannedPayload} from "@/src/components/cadets/results-feedback/ScanResultCard";
import TaskAttempt from "@/src/models/TaskAttempt";
import {useCameraPermissions} from "expo-camera";
import StudentScanFrame from "@/src/components/cadets/results-feedback/StudentScanFrame";
import {database} from "@/src/databaseConfig/index.native";

function StudentScannerPage() {
    const [permission, requestPermission] = useCameraPermissions()
    const navigation = useNavigation();

    const hasScanned = useRef(false)
    const [isProcessing, setIsProcessing] = useState(false);
    const [result, setResult] = useState<ScannedPayload | null>(null);

    const handleBarcodeScanned = async (data: string) => {
        if (hasScanned.current) return;
        hasScanned.current = true;
        setIsProcessing(true);

        try {
            const payload: ScannedPayload = JSON.parse(data);

            await database.write(async () => {
                const attempt = await database.get<TaskAttempt>('task_attempts')
                    .find(payload.attemptId);
                await attempt?.update(record => {
                    record.status = payload.status;
                    record.supervisorNotes = payload.notes;
                    record.signedBy = payload.captainId;
                    record.signedAt = new Date();
                })
            })
            setResult(payload);
        } catch (error) {
            console.error("Error processing scanned data:", error);
        } finally {
            setIsProcessing(false);
        }
    }

    if (result) {
        return (
            <ScanResultCard result={result} onContinue={() => navigation.navigate("Home")} />
        )
    }

    return (
        <StudentScanFrame permission={permission} requestPermission={requestPermission}
                          isProcessing={isProcessing} onScan={handleBarcodeScanned}
                          onGoBack={() => navigation.goBack()}
        />
    );
}

export default StudentScannerPage;