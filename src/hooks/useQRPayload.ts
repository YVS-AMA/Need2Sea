import {useCallback, useRef, useState} from "react";
import Task from "@/src/models/Task";
import TaskAttempt from "@/src/models/TaskAttempt";
import UserInformation from "@/src/models/UserInformation";
import {QRPayload} from "@/src/models/QRPayload";

const QR_EXPIRY_MS = 60_000;

export function useQRPayload(task: Task | null | undefined, attempt: TaskAttempt | null | undefined, user: UserInformation | null | undefined) {
    const [payload, setPayload] = useState<string | null>(null);
    const [expiresIn, setExpiresIn] = useState(60);
    const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

    const generate = useCallback(() => {
        if (!task || !attempt || !user) return;

        if (intervalRef.current) clearInterval(intervalRef.current);

        const data: QRPayload = {
            t:  task.title,
            ca: attempt.completedAt.getTime(),
            n:  user.name,
            st: attempt.status.toString(),
            ts: Date.now(),
        };

        setPayload(JSON.stringify(data));
        setExpiresIn(60);

        intervalRef.current = setInterval(() => {
            setExpiresIn(prev => {
                if (prev <= 1) {
                    clearInterval(intervalRef.current!);
                    setPayload(null);
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);
    }, [task, attempt, user]);

    const reset = useCallback(() => {
        if (intervalRef.current) clearInterval(intervalRef.current);
        setPayload(null);
        setExpiresIn(60);
    }, []);

    return { payload, expiresIn, generate, reset };
}