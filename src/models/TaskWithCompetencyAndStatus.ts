import {TaskAttemptStatus} from "@/src/models/TaskAttemptStatus";
import Task from "@/src/models/Task";
import Competency from "@/src/models/Competency";

export interface TaskWithCompetencyAndStatus {
    task: Task;
    competency: Competency | null;
    status: TaskAttemptStatus | null;
}