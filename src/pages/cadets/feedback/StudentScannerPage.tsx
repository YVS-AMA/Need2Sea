import {useRef, useState} from "react";
import {useNavigation} from "@react-navigation/native";
import ScanResultCard from "@/src/components/cadets/results-feedback/ScanResultCard";
import TaskAttempt from "@/src/models/TaskAttempt";
import {useCameraPermissions} from "expo-camera";
import StudentScanFrame from "@/src/components/cadets/results-feedback/StudentScanFrame";
import {database} from "@/src/databaseConfig/index.native";
import {CaptainFeedbackQRPayload} from "@/src/models/CaptainFeedbackQRPayload";
import {Q} from "@nozbe/watermelondb";
import Task from "@/src/models/Task";
import {TaskAttemptStatus} from "@/src/models/TaskAttemptStatus";
import {NativeStackNavigationProp} from "@react-navigation/native-stack";
import {CadetMainStackParamList} from "@/src/navigation/CadetMainStack";

function StudentScannerPage() {
    const [permission, requestPermission] = useCameraPermissions()
    const navigation = useNavigation<NativeStackNavigationProp<CadetMainStackParamList>>();

    const hasScanned = useRef(false)
    const [isProcessing, setIsProcessing] = useState(false);
    const [result, setResult] = useState<CaptainFeedbackQRPayload | null>(null);

    const handleBarcodeScanned = async (data: string) => {
        if (hasScanned.current) return;
        hasScanned.current = true;
        setIsProcessing(true);

        try {
            const payload: CaptainFeedbackQRPayload = JSON.parse(data);

            setResult(payload);

            if (!result) return;

            await database.write(async () => {
                // 1. Find the task by title
                const tasks = await database.get<Task>('tasks')
                    .query(Q.where("title", result.t))
                    .fetch();

                if (tasks.length === 0) {
                    throw new Error("Task not found");
                }

                // 2. Find the latest attempt for that task
                const attempts = await database.get<TaskAttempt>('task_attempts')
                    .query(
                        Q.where("task_id", tasks[0].id),
                        Q.sortBy("created_at", Q.desc),
                        Q.take(1)
                    )
                    .fetch();

                if (attempts.length === 0) {
                    throw new Error("No attempt found for task");
                }

                const attempt = attempts[0];

                // 3. Update it
                await attempt.update(record => {
                    record.status = TaskAttemptStatus[payload.st as keyof typeof TaskAttemptStatus];
                    record.supervisorNotes = payload.no;
                    record.signedBy = payload.n;
                    record.signedAt = new Date();
                });
            });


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