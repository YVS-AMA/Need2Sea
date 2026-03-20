import { useEffect, useState } from "react";
import { database } from "@/src/databaseConfig/index.native";
import Task from "@/src/models/Task";
import Journey from "@/src/models/Journey";
import TaskAttempt from "@/src/models/TaskAttempt";
import { TaskAttemptStatus } from "@/src/models/TaskAttemptStatus";
import { switchMap, combineLatest } from "rxjs";
import { Q } from "@nozbe/watermelondb";
import {TaskWithCompetencyAndStatus} from "@/src/models/TaskWithCompetencyAndStatus";

function useTasksWithCompetencyAndStatusForShipType(): TaskWithCompetencyAndStatus[] {
    const [items, setItems] = useState<TaskWithCompetencyAndStatus[]>([]);

    useEffect(() => {
        const tasks$ = database
            .get<Journey>("journeys")
            .query(Q.where("is_active", true))
            .observe()
            .pipe(
                switchMap((journeys) => {
                    if (journeys.length === 0) {
                        return database.get<Task>("tasks").query(Q.where("category", "Cadet"))
                            .observeWithColumns(["isStarred"]);
                    }
                    const shipTypeId = journeys[0].shipTypeId;
                    return database
                        .get<Task>("tasks")
                        .query(
                            Q.on("task_ship_types", "ship_type_id", shipTypeId),
                            Q.where("category", "Cadet"))
                        .observeWithColumns(["isStarred"]);
                })
            );

        const attempts$ = database
            .get<TaskAttempt>("task_attempts")
            .query()
            .observe();

        const sub = combineLatest([tasks$, attempts$]).subscribe({
            next: async ([rawTasks, allAttempts]) => {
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

                const resolved: TaskWithCompetencyAndStatus[] = await Promise.all(
                    rawTasks.map(async (task) => ({
                        task,
                        competency: task.category === 'Cadet'
                            ? (await task.competency.fetch())?.competencyName ?? null
                            : null,
                        status: latestAttemptByTask.get(task.id)?.status ?? null
                    }))
                );

                setItems(resolved);
            },
            error: (err) => console.error("useTasksWithStatusForShipType error:", err),
        });

        return () => sub.unsubscribe();
    }, []);

    return items;
}

export default useTasksWithCompetencyAndStatusForShipType;