import { useState, useCallback, useEffect } from "react";
import { useDatabase } from "@nozbe/watermelondb/hooks";
import { Q } from "@nozbe/watermelondb";
import TaskAttempt from "@/src/models/TaskAttempt";
import TaskAttemptMessage from "@/src/models/TaskAttemptMessage";
import Task from "@/src/models/Task";

export type FeedbackStatus = "idle" | "scanning" | "processing" | "success" | "error";

export interface ParsedFeedbackPayload {
    taskAttemptId: string;
    taskId: string;
    isApproved: boolean;
    supervisorNotes: string | null;
    signedBy: string;
    signedAt: string;
    dataHash: string;
    hashAlgorithm: string;
}

export interface FeedbackResult {
    attempt: TaskAttempt;
    task: Task;
    payload: ParsedFeedbackPayload;
    isApproved: boolean;
    supervisorNotes: string | null;
    signedBy: string;
    signedAt: Date;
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
                        if (attempt) {
                            task = await database.get<Task>("tasks").find(attempt.taskId);
                        }
                    } catch {

                    }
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

    useEffect(() => {
        loadPastFeedback();
    }, [loadPastFeedback]);

    const parsePayload = useCallback((raw: string): ParsedFeedbackPayload => {
        try {
            const parsed = JSON.parse(raw);
            if ( !parsed.taskAttemptId || !parsed.taskId || typeof parsed.isApproved !== "boolean" ||
                !parsed.signedBy || !parsed.signedAt || !parsed.dataHash || !parsed.hashAlgorithm
            ) {
                throw new Error("Invalid QR payload structure.");
            }
            return parsed as ParsedFeedbackPayload;
        } catch {
            throw new Error(
                "Could not read feedback QR code. Please ask your captain to regenerate it."
            );
        }
    }, []);

    const handleScan = useCallback(
        async (raw: string) => {
            if (status === "processing") return;
            setStatus("processing");
            setError(null);

            try {
                const payload = parsePayload(raw);

                const existing = await database.get<TaskAttemptMessage>("task_attempt_messages")
                    .query(Q.where("data_hash", payload.dataHash)).fetchCount();

                const attempt = await database.get<TaskAttempt>("task_attempts")
                    .find(payload.taskAttemptId);

                const task = await database.get<Task>("tasks").find(payload.taskId);

                if (existing > 0) {
                    setResult({
                        attempt, task, payload, isApproved: payload.isApproved,
                        supervisorNotes: payload.supervisorNotes, signedBy: payload.signedBy,
                        signedAt: new Date(payload.signedAt),
                        alreadySaved: true,
                    });
                    setStatus("success");
                    return;
                }

                await database.write(async () => {
                    await database.get<TaskAttemptMessage>("task_attempt_messages")
                        .create((msg) => {
                            msg.hashAlgorithm = payload.hashAlgorithm;
                            msg.dataHash = payload.dataHash;
                            (msg as any).deviceId = deviceId;
                            (msg as any).taskAttemptId = payload.taskAttemptId;
                            msg.status = payload.isApproved ? "approved" : "redo";
                        });

                    await attempt.update((a) => {
                        a.status = payload.isApproved ? "completed" : "redo";
                        (a as any).signedBy = payload.signedBy;
                        (a as any).supervisorNotes = payload.supervisorNotes;
                        (a as any).signedAt = new Date(payload.signedAt);
                    });
                });

                setResult({attempt, task, payload, isApproved: payload.isApproved,
                    supervisorNotes: payload.supervisorNotes, signedBy: payload.signedBy,
                    signedAt: new Date(payload.signedAt),
                    alreadySaved: false});

                setStatus("success");
                await loadPastFeedback();
            } catch (e: any) {
                setError(e?.message ?? "An unexpected error occurred.");
                setStatus("error");
            }
        },
        [database, deviceId, parsePayload, status, loadPastFeedback]
    );

    const reset = useCallback(() => {
        setStatus("idle");
        setError(null);
        setResult(null);
    }, []);

    const startScanning = useCallback(() => setStatus("scanning"), []);

    return {status, error, result, pastFeedback, isLoadingHistory, handleScan, startScanning, reset, loadPastFeedback};
}

export default useCadetFeedback;