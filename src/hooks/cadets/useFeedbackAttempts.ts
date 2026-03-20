import { useEffect, useState } from "react";
import { database } from "@/src/databaseConfig/index.native";
import TaskAttempt from "@/src/models/TaskAttempt";
import { Q } from "@nozbe/watermelondb";
import { TaskAttemptStatus } from "@/src/models/TaskAttemptStatus";

function useFeedbackAttempts(taskId: string) {
    const [allAttempts, setAllAttempts] = useState<TaskAttempt[]>([]);
    const [latestAttempt, setLatestAttempt] = useState<TaskAttempt | null>(null);

    useEffect(() => {
        const sub = database.get<TaskAttempt>('task_attempts')
            .query(Q.where('task_id', taskId), Q.sortBy('created_at', Q.desc))
            .observe()
            .subscribe(results => {
                setAllAttempts(results);
                setLatestAttempt(results[0] ?? null);
            });
        return () => sub.unsubscribe();
    }, [taskId]);

    const feedbackAttempts = allAttempts.filter(
        a => a.status !== TaskAttemptStatus.incomplete
    );

    return { allAttempts, latestAttempt, feedbackAttempts };
}

export default useFeedbackAttempts;

export function formatDate(date: Date | null | undefined): string {
    if (!date) return "Unknown date";
    return new Intl.DateTimeFormat("en-GB", {
        day: "2-digit", month: "short", year: "numeric",
    }).format(new Date(date));
}

export function formatRelativeDate(date: Date | null | undefined): string {
    if (!date) return "";
    const diffDays = Math.floor((Date.now() - new Date(date).getTime()) / 86_400_000);
    if (diffDays === 0) return "Today";
    if (diffDays === 1) return "Yesterday";
    if (diffDays < 7) return `${diffDays} days ago`;
    return formatDate(date);
}

export function getAttemptStyle(status: string) {
    switch (status) {
        case TaskAttemptStatus.approved:
            return {
                accentColor: '#059669',
                dotBg: '#DCFCE7',
                badgeBg: '#DCFCE7',
                badgeText: '#059669',
                noteBorder: '#BBF7D0',
                label: 'Approved',
            };
        case TaskAttemptStatus.redo:
            return {
                accentColor: '#F59E0B',
                dotBg: '#FEF3C7',
                badgeBg: '#FEF3C7',
                badgeText: '#B45309',
                noteBorder: '#FDE68A',
                label: 'Redo',
            };
        case TaskAttemptStatus.completed:
            return {
                accentColor: '#3B82F6',
                dotBg: '#DBEAFE',
                badgeBg: '#DBEAFE',
                badgeText: '#1D4ED8',
                noteBorder: '#BFDBFE',
                label: 'Completed',
            };
        default:
            return {
                accentColor: '#64748B',
                dotBg: '#F1F5F9',
                badgeBg: '#F1F5F9',
                badgeText: '#64748B',
                noteBorder: '#E8E8E8',
                label: status,
            };
    }
}