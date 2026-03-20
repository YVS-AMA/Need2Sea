import {useEffect, useState} from "react";
import UserInformation from "@/src/models/UserInformation";
import {database} from "@/src/databaseConfig/index.native";
import {TaskAttemptStatus} from "@/src/models/TaskAttemptStatus";
import {StudentQRPayload} from "@/src/models/StudentQRPayload";
import {parseAndValidateQR} from "@/src/utils/parse-qr-payload";
import {CaptainFeedbackQRPayload} from "@/src/models/CaptainFeedbackQRPayload";

interface SignedResult {
    payload: string;
    isApproved: boolean;
}

interface UseCaptainFeedbackReturn {
    taskName: string;
    completedAt: Date | null;
    signedResult: SignedResult | null;
    isLoading: boolean;
    error: string | null;
    handleSignTask: (notes: string, isApproved: boolean) => Promise<void>;
}

function useCaptainFeedback(scannedPayload: string): UseCaptainFeedbackReturn {
    const [taskName, setTaskName] = useState<string>("");
    const [completedAt, setCompletedAt] = useState<Date | null>(null);
    const [studentQRPayload, setStudentQRPayload] = useState<StudentQRPayload | null>(null);
    const [signedResult, setSignedResult] = useState<SignedResult | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        async function fetchTaskData() {
            try {
                const data: StudentQRPayload | null = parseAndValidateQR(scannedPayload)
                setStudentQRPayload(data);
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
        if (!studentQRPayload) return;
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

            setTaskName(studentQRPayload.t);
            setCompletedAt(new Date(studentQRPayload.ca));

            const returnData : CaptainFeedbackQRPayload = {
                t: studentQRPayload.t,
                n:  captainProfile.name,
                st: newStatus,
                no: notes,
                sig: `signed_by_${captainSeabookNr}`,
                ts: Date.now(),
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

    return {taskName, completedAt, signedResult, isLoading, error, handleSignTask};
}

export default useCaptainFeedback;