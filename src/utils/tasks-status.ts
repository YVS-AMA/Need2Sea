import {colors} from "@/src/constants/style";
import {CheckCircle2, Circle, Clock, PenTool} from "@tamagui/lucide-icons";
import {TaskFilterType} from "@/src/model/cadets/tasks";

interface StatusConfig {
    color: string;
    bg: string;
    icon: any;
    label: string;
    priority: number;
}

function getStatusConfig  (status: string): StatusConfig {
    const s = status?.toLowerCase();
    switch (s) {
        case 'finished':
            return { color: colors.warning, bg: '#FEF3C7', icon: CheckCircle2, label: 'Waiting for Approval',
                priority: 2 };
        case 'started':
            return { color: colors.success, bg: '#D1FAE5', icon: Clock, label: 'Started', priority: 1 };
        case 'signed':
            return { color: colors.info, bg: '#DBEAFE', icon: PenTool, label: 'Signed', priority: 3 };
        case 'undone':
        default:
            return { color: colors.textSecondary, bg: colors.border, icon: Circle, label: 'Undone',
            priority: 4};
    }
}


export default getStatusConfig;