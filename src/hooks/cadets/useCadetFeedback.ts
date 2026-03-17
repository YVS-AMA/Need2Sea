import { useState, useCallback, useEffect } from "react";
import { useDatabase } from "@nozbe/watermelondb/hooks";
import { Q } from "@nozbe/watermelondb";
import TaskAttempt from "@/src/models/TaskAttempt";
import TaskAttemptMessage from "@/src/models/TaskAttemptMessage";
import Task from "@/src/models/Task";
import { TaskAttemptStatus } from "@/src/models/TaskAttemptStatus";

export interface CaptainQRPayload {
    attemptId: string;
    status: TaskAttemptStatus;
    notes: string;
    captainId: string;
    signature: string;
}

export type FeedbackStatus = "idle" | "scanning" | "processing" | "success" | "error";

export interface FeedbackResult {
    attempt: TaskAttempt;
    task: Task | null;
    isApproved: boolean;
    supervisorNotes: string;
    signedBy: string;
    alreadySaved: boolean;
}

export interface PastFeedbackItem {
    message: TaskAttemptMessage;
    attempt: TaskAttempt | null;
    task: Task | null;
}

function useCadetFeedback(deviceId: string) {
    const database = useDatabase();

    const [status, setStatus] = useState<FeedbackStatus>("idle");
    const [error, setError] = useState<string | null>(null);
    const [result, setResult] = useState<FeedbackResult | null>(null);
    const [pastFeedback, setPastFeedback] = useState<PastFeedbackItem[]>([]);
    const [isLoadingHistory, setIsLoadingHistory] = useState(false);

    const loadPastFeedback = useCallback(async () => {
        setIsLoadingHistory(true);
        try {
            const messages = await database
                .get<TaskAttemptMessage>("task_attempt_messages")
                .query(Q.where("device_id", deviceId), Q.sortBy("created_at", Q.desc)).fetch();

            const enriched: PastFeedbackItem[] = await Promise.all(
                messages.map(async (msg) => {
                    let attempt: TaskAttempt | null = null;
                    let task: Task | null = null;
                    try {
                        attempt = await database.get<TaskAttempt>("task_attempts").find(msg.taskAttemptId);
                        if (attempt) task = await database.get<Task>("tasks").find(attempt.taskId);
                    } catch { /* record may have been deleted */ }
                    return { message: msg, attempt, task };
                })
            );
            setPastFeedback(enriched);
        } catch (e) {
            console.error("Failed to load past feedback", e);
        } finally {
            setIsLoadingHistory(false);
        }
    }, [database, deviceId]);

    useEffect(() => { loadPastFeedback(); }, [loadPastFeedback]);

    const parsePayload = useCallback((raw: string): CaptainQRPayload => {
        try {
            const parsed = JSON.parse(raw);
            if (!parsed.attemptId || !parsed.status || !parsed.captainId || !parsed.signature) {
                throw new Error("Missing required fields.");
            }
            if (parsed.signature !== `signed_by_${parsed.captainId}`) {
                throw new Error("Signature verification failed.");
            }
            return parsed as CaptainQRPayload;
        } catch {
            throw new Error("Could not read this QR code. Please ask your captain to regenerate it.");
        }
    }, []);

    const buildDedupeKey = (p: CaptainQRPayload) =>
        `${p.attemptId}::${p.status}::${p.captainId}`;

    const handleScan = useCallback(async (raw: string) => {
        if (status === "processing") return;
        setStatus("processing");
        setError(null);

        try {
            const payload    = parsePayload(raw);
            const isApproved = payload.status === TaskAttemptStatus.approved;
            const dedupeKey  = buildDedupeKey(payload);

            const existing = await database
                .get<TaskAttemptMessage>("task_attempt_messages")
                .query(Q.where("data_hash", dedupeKey))
                .fetchCount();

            const attempt = await database.get<TaskAttempt>("task_attempts").find(payload.attemptId);

            let task: Task | null = null;
            try { task = await database.get<Task>("tasks").find(attempt.taskId); } catch { /* ok */ }

            if (existing > 0) {
                setResult({ attempt, task, isApproved, supervisorNotes: payload.notes, signedBy: payload.captainId, alreadySaved: true });
                setStatus("success");
                return;
            }

            await database.write(async () => {
                await database.get<TaskAttemptMessage>("task_attempt_messages").create((msg: any) => {
                    msg.hashAlgorithm  = "sha256-signature";
                    msg.dataHash       = dedupeKey;
                    msg.deviceId       = deviceId;
                    msg.taskAttemptId  = payload.attemptId;
                    msg.status         = payload.status;
                });
                await attempt.update((a) => {
                    a.status          = payload.status;
                    a.supervisorNotes = payload.notes;
                    a.signedBy        = payload.captainId;
                    a.signedAt        = new Date();
                });
            });

            setResult({ attempt, task, isApproved, supervisorNotes: payload.notes,
                signedBy: payload.captainId, alreadySaved: false });
            setStatus("success");
            await loadPastFeedback();
        } catch (e: any) {
            setError(e?.message ?? "An unexpected error occurred.");
            setStatus("error");
        }
    }, [database, deviceId, parsePayload, status, loadPastFeedback]);

    const reset         = useCallback(() => { setStatus("idle"); setError(null);
        setResult(null); }, []);
    const startScanning = useCallback(() => setStatus("scanning"), []);

    return { status, error, result, pastFeedback, isLoadingHistory, handleScan, startScanning, reset, loadPastFeedback }
}

export default useCadetFeedback;