import Task from "@/src/models/Task";
import TaskAttempt from "@/src/models/TaskAttempt";
import {useEffect, useState} from "react";
import {database} from "@/src/databaseConfig/index.native";
import {Q} from "@nozbe/watermelondb";

interface SteeringData {
    allSteeringTasks: Task[]
    allAttempts: TaskAttempt[]
}

function useSteeringData (): { steeringData: SteeringData; loading: boolean }  {
    const [steeringData, setSteeringData] = useState<SteeringData>({
        allSteeringTasks: [],
        allAttempts: []
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        Promise.all([
            database.get<Task>('tasks')
                .query(Q.where('category', Q.oneOf(['compass_day', 'compass_night', 'sight', 'port'])))
                .fetch(),
            database.get<TaskAttempt>('task_attempts')
                .query()
                .fetch()
        ]).then(([allSteeringTasks, allAttempts]) => {
            setSteeringData({
                allSteeringTasks: allSteeringTasks as Task[],
                allAttempts: allAttempts as TaskAttempt[]
            });
        }).finally(() => setLoading(false));
    }, []);

    return { steeringData, loading };
}

export default useSteeringData;