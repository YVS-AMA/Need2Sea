import { useEffect, useState } from "react";
import { database } from "@/src/databaseConfig/index.native";
import Task from "@/src/models/Task";
import Journey from "@/src/models/Journey";
import { TaskAttemptStatus } from "@/src/models/TaskAttemptStatus";
import { switchMap } from "rxjs/operators";
import {Q} from "@nozbe/watermelondb";

export interface TaskWithStatus {
    task: Task;
    status: TaskAttemptStatus | null;
}

async function resolveStatus(task: Task): Promise<TaskWithStatus> {
    const attempts = await task.taskAttempts
        .extend(Q.sortBy("created_at", Q.desc), Q.take(1))
        .fetch();
    return {
        task,
        status: attempts[0]?.status ?? null,
    };
}

function useTasksWithStatusForShipType(): TaskWithStatus[] {
    const [tasks, setTasks] = useState<TaskWithStatus[]>([]);

    useEffect(() => {
        const sub = database
            .get<Journey>("journeys")
            .query(Q.where("is_active", true))
            .observe()
            .pipe(
                switchMap((journeys) => {
                    if (journeys.length === 0) {
                        // If no active journey, fetch all tasks
                        return database.get<Task>("tasks").query().observe();
                    } else {
                        const shipTypeId = journeys[0].shipTypeId;
                        return database
                            .get<Task>("tasks")
                            .query(Q.on("task_ship_types", "ship_type_id", shipTypeId))
                            .observe();
                    }
                })
            )
            .subscribe({
                next: async (rawTasks) => {
                    const resolved = await Promise.all(rawTasks.map(resolveStatus));
                    setTasks(resolved);
                },
                error: (err) => console.error("useTasksForShipType error:", err),
            });

        return () => sub.unsubscribe();
    }, []);

    return tasks;
}

export default useTasksWithStatusForShipType;
