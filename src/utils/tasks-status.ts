import {TaskAttemptStatus} from "@/src/models/TaskAttemptStatus";
import {BadgeCheck, CheckCircle2, Circle, RotateCcw} from "@tamagui/lucide-icons";

const STATUS_CONFIG = {
    [TaskAttemptStatus.incomplete]: {
        label: "Undone", color: "#9CA3AF", bg: "#F3F4F6",
        icon: Circle, priority: 5,
    },
    [TaskAttemptStatus.completed]: {
        label: "Awaiting", color: "#D97706", bg: "#FEF3C7",
        icon: CheckCircle2, priority: 2,
    },
    [TaskAttemptStatus.approved]: {
        label: "Approved", color: "#2563EB", bg: "#EFF6FF",
        icon: BadgeCheck, priority: 3,
    },
    [TaskAttemptStatus.redo]: {
        label: "Redo", color: "#DC2626", bg: "#FEE2E2",
        icon: RotateCcw, priority: 4,
    },
};

export default function getStatusConfig(status: TaskAttemptStatus | null) {
    if (status === null || status === undefined) return STATUS_CONFIG[TaskAttemptStatus.incomplete];
    return STATUS_CONFIG[status] ?? STATUS_CONFIG[TaskAttemptStatus.incomplete];
}