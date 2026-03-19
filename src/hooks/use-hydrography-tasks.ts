import { useEffect, useState } from "react";
import { database } from "@/src/databaseConfig/index.native";
import Task from "@/src/models/Task";
import TaskAttempt from "@/src/models/TaskAttempt";
import { TaskAttemptStatus } from "@/src/models/TaskAttemptStatus";
import { combineLatest } from "rxjs";
import { Q } from "@nozbe/watermelondb";
import { TaskWithCompetencyAndStatus } from "@/src/models/TaskWithCompetencyAndStatus";

function useHydrographyTasksWithStatus(): TaskWithCompetencyAndStatus[] {
    const [items, setItems] = useState<TaskWithCompetencyAndStatus[]>([]);

    useEffect(() => {
        const tasks$ = database
            .get<Task>("tasks")
            .query(Q.where("category", "Hydrography"))
            .observeWithColumns(["isStarred"])

        const attempts$ = database
            .get<TaskAttempt>("task_attempts")
            .query()
            .observe();

        const sub = combineLatest([tasks$, attempts$]).subscribe({
            next: ([rawTasks, allAttempts]) => {
                const latestByTask = new Map<string, TaskAttemptStatus | null>();

                for (const attempt of allAttempts) {
                    const existing = latestByTask.get(attempt.taskId);
                    if (existing === undefined) {
                        latestByTask.set(attempt.taskId, attempt.status);
                    }
                }

                const latestAttemptByTask = new Map<string, TaskAttempt>();
                for (const attempt of allAttempts) {
                    const current = latestAttemptByTask.get(attempt.taskId);
                    if (!current || attempt.createdAt > current.createdAt) {
                        latestAttemptByTask.set(attempt.taskId, attempt);
                    }
                }

                // @ts-ignore
                const resolved: TaskWithCompetencyAndStatus[] = rawTasks.map((task) => ({
                    task,
                    status: latestAttemptByTask.get(task.id)?.status ?? null,
                }));

                setItems(resolved);
            },
            error: (err) => console.error("useHydrographyTasksWithStatus error:", err),
        });

        return () => sub.unsubscribe();
    }, []);

    return items;
}

export default useHydrographyTasksWithStatus;
