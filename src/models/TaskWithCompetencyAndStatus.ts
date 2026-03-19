import {TaskAttemptStatus} from "@/src/models/TaskAttemptStatus";
import Task from "@/src/models/Task";

export interface TaskWithCompetencyAndStatus {
    task: Task;
    competency: String | null;
    status: TaskAttemptStatus | null;
}