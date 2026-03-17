import {useEffect, useState} from "react";
import Task from "@/src/models/Task";
import TaskAttempt from "@/src/models/TaskAttempt";
import UserInformation from "@/src/models/UserInformation";
import {database} from "@/src/databaseConfig/index.native";
import {TaskAttemptStatus} from "@/src/models/TaskAttemptStatus";

interface SignedResult {
    payload: string;
    isApproved: boolean;
}

interface UseCaptainFeedbackReturn {
    task: Task | null;
    attempt: TaskAttempt | null;
    signedResult: SignedResult | null;
    isLoading: boolean;
    error: string | null;
    handleSignTask: (notes: string, isApproved: boolean) => Promise<void>;
}

function useCaptainFeedback(scannedPayload: string): UseCaptainFeedbackReturn {
    const [task, setTask] = useState<Task | null>(null);
    const [attempt, setAttempt] = useState<TaskAttempt | null>(null);
    const [signedResult, setSignedResult] = useState<SignedResult | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        async function fetchTaskData() {
            try {
                const data = JSON.parse(scannedPayload);
                const {attemptId} = data;

                if (!attemptId) {
                    setError("Invalid QR code, no attempt ID found.");
                    return;
                }

                const fetchedAttempt = await database.get<TaskAttempt>("task_attempts")
                    .find(attemptId);

                if (!fetchedAttempt?.taskId) {
                    setError("Task attempt not found on this device.");
                    return;
                }

                const fetchedTask = await database.get<Task>("tasks").find(fetchedAttempt.taskId);
                setAttempt(fetchedAttempt);
                setTask(fetchedTask);
            } catch (err) {
                setError("Failed to load. Please re-scan the QR code.");
                console.error("useCaptainFeedback fetch error:", err);
            } finally {
                setIsLoading(false);
            }
        }

        fetchTaskData();
    }, [scannedPayload]);

    const handleSignTask = async (notes: string, isApproved: boolean) =>
    {
        if (!attempt) return;
        try {
            const users = await database.get<UserInformation>("user_informations").query()
                .fetch();

            const captainProfile = users[0];

            if (captainProfile.role.toLowerCase() !== "supervisor") {
                setError("Only supervisors can sign tasks.");
                return;
            }

            const captainSeabookNr = captainProfile.seafarersBookNr;
            const newStatus = isApproved ? TaskAttemptStatus.approved
                : TaskAttemptStatus.redo;

            await database.write(async () => {
                await attempt.update((record) => {
                    record.status = newStatus;
                    record.supervisorNotes = notes;
                    record.signedAt = new Date();
                    record.signedBy = captainSeabookNr;
                });
            });

            const returnData = {
                attemptId: attempt.id,
                status: newStatus,
                notes,
                captainId: captainSeabookNr,
                signature: `signed_by_${captainSeabookNr}`,
            };

            setSignedResult({
                payload: JSON.stringify(returnData),
                isApproved,
            });
        } catch (err) {
            setError("Failed to sign the task. Please try again.");
            console.error("useCaptainFeedback sign error:", err);
        }
    };

    return {task, attempt, signedResult, isLoading, error, handleSignTask};
}

export default useCaptainFeedback;