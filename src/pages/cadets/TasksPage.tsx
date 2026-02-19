import {TaskFilterType} from "@/src/model/cadets/tasks";
import {useState} from "react";

const FILTER_OPTIONS: { key: TaskFilterType; label: string }[] = [
    { key: 'all', label: 'All Tasks' },
    { key: 'started', label: 'In Progress' },
    { key: 'finished', label: 'Awaiting' },
    { key: 'signed', label: 'Signed' },
    { key: 'undone', label: 'Undone' }
];


function TasksPageCadets() {

    // const [activeFilter, setActiveFilter] = useState<FilterType>('all');

    return (

    )
}

export default TasksPageCadets;