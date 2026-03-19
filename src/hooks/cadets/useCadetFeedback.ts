import { useState, useCallback, useEffect } from "react";
import { useDatabase } from "@nozbe/watermelondb/hooks";
import { Q } from "@nozbe/watermelondb";
import TaskAttempt from "@/src/models/TaskAttempt";
import TaskAttemptMessage from "@/src/models/TaskAttemptMessage";
import Task from "@/src/models/Task";
import { TaskAttemptStatus } from "@/src/models/TaskAttemptStatus";
import {CaptainFeedbackQRPayload} from "@/src/models/CaptainFeedbackQRPayload";

export type FeedbackStatus = "idle" | "scanning" | "processing" | "success" | "error";

export interface FeedbackResult {
    attempt: TaskAttempt | null;
    task: Task | null;
    isApproved: boolean;
    supervisorNotes: string;
    signedBy: string;
    alreadySaved: boolean;
}

export interface PastFeedbackItem {
    attempt: TaskAttempt | null;
    task: Task | null;
}

function useCadetFeedback(deviceId: string) {
    const database = useDatabase();

    const [status, setStatus] = useState<FeedbackStatus>("idle");
    const [attempt, setAttempt] = useState<TaskAttempt | null>(null);
    const [task, setTask] = useState<Task | null>(null);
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

    const parsePayload = useCallback((raw: string): CaptainFeedbackQRPayload => {
        try {
            const parsed = JSON.parse(raw);
            if (!parsed.t || !parsed.st || !parsed.n || !parsed.sig) {
                console.log("Missing required fields");
                throw new Error("Missing required fields.");
            }
            if (parsed.signature !== `signed_by_${parsed.captainId}`) {
                console.log("Signature verification failed");
                throw new Error("Signature verification failed.");
            }
            return parsed as CaptainFeedbackQRPayload;
        } catch (error) {
            throw new Error("Could not read this QR code. Please ask your captain to regenerate it. ");
        }
    }, []);


    const handleScan = useCallback(async (raw: string) => {
        if (status === "processing") return;
        setStatus("processing");
        setError(null);

        try {
            const payload    = parsePayload(raw);
            const isApproved = payload.st === TaskAttemptStatus.approved;

            await database.write(async () => {
                // 1. Find the task by title
                const tasks = await database.get<Task>('tasks')
                    .query(Q.where("title", payload.t))
                    .fetch();

                if (tasks.length === 0 || tasks.length > 1) {
                    throw new Error("Task name incorrect or multiple tasks found with the same name.");
                }
                const task = tasks[0];
                setTask(task);

                // 2. Find the latest attempt for that task
                const attempts = await database.get<TaskAttempt>('task_attempts')
                    .query(
                        Q.where("task_id", task.id),
                        Q.sortBy("created_at", Q.desc),
                        Q.take(1)
                    )
                    .fetch();

                if (attempts.length === 0) {
                    throw new Error("No attempt found for task");
                }

                const attempt = attempts[0];
                setAttempt(attempt);

                // 3. Update it
                await attempt.update(record => {
                    record.status = TaskAttemptStatus[payload.st as keyof typeof TaskAttemptStatus];
                    record.supervisorNotes = payload.no;
                    record.signedBy = payload.n;
                    record.signedAt = new Date();
                });
            });

            setResult({ attempt, task, isApproved, supervisorNotes: payload.no,
                signedBy: payload.n, alreadySaved: false });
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