import {TaskAttemptStatus} from "@/src/models/TaskAttemptStatus";
import Task from "@/src/models/Task";

export interface TaskWithStatus {
    task: Task;
    status: TaskAttemptStatus | null;
}