import {useEffect, useState} from "react";
import Task from "@/src/models/Task";
import TaskAttempt from "@/src/models/TaskAttempt";

export interface TaskDetails {
    title: string;
    category: string;
    description: string;
    isStarred: boolean;
    duration: string;
    startedOn: string;
    completedOn: string;
    messageCount: number;
}

function formatDate(date: Date | null | undefined): string {
    if (!date) return "—";
    return date.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    });
}

function formatDuration(hours: number): string {
    if (hours < 1) return `${Math.round(hours * 60)} min`;
    const h = Math.floor(hours);
    const m = Math.round((hours - h) * 60);
    return m > 0 ? `${h}h ${m}m` : `${h}h`;
}

function useTaskDetails(
    task: Task | null,
    attempt: TaskAttempt | null
): TaskDetails | null {
    const [messageCount, setMessageCount] = useState(0);

    useEffect(() => {
        if (!attempt) return;
        attempt.messages
            .fetchCount()
            .then(setMessageCount)
            .catch(() => setMessageCount(0));
    }, [attempt]);

    if (!task || !attempt) return null;

    return {
        title: task.title,
        category: task.category,
        description: task.description,
        isStarred: task.isStarred,
        duration: formatDuration(attempt.durationInHours),
        startedOn: formatDate(attempt.createdAt),
        completedOn: formatDate(attempt.completedAt),
        messageCount,
    };
}

export default useTaskDetails;
