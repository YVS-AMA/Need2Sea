import { useEffect, useState } from "react";
import { database } from "@/src/databaseConfig/index.native";
import Task from "@/src/models/Task";
import Journey from "@/src/models/Journey";
import TaskAttempt from "@/src/models/TaskAttempt";
import { TaskAttemptStatus } from "@/src/models/TaskAttemptStatus";
import { switchMap, combineLatest } from "rxjs";
import { Q } from "@nozbe/watermelondb";

export interface TaskWithStatus {
    task: Task;
    status: TaskAttemptStatus | null;
}

function useTasksWithStatusForShipType(): TaskWithStatus[] {
    const [items, setItems] = useState<TaskWithStatus[]>([]);

    useEffect(() => {
        const tasks$ = database
            .get<Journey>("journeys")
            .query(Q.where("is_active", true))
            .observe()
            .pipe(
                switchMap((journeys) => {
                    if (journeys.length === 0) {
                        return database.get<Task>("tasks").query().observe();
                    }
                    const shipTypeId = journeys[0].shipTypeId;
                    return database
                        .get<Task>("tasks")
                        .query(Q.on("task_ship_types", "ship_type_id", shipTypeId))
                        .observe();
                })
            );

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

                const resolved: TaskWithStatus[] = rawTasks.map((task) => ({
                    task,
                    status: latestAttemptByTask.get(task.id)?.status ?? null,
                }));

                setItems(resolved);
            },
            error: (err) => console.error("useTasksWithStatusForShipType error:", err),
        });

        return () => sub.unsubscribe();
    }, []);

    return items;
}

export default useTasksWithStatusForShipType;