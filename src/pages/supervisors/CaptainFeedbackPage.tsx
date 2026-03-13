import {useRoute} from "@react-navigation/native";
import {useEffect, useState} from "react";
import Task from "@/src/models/Task";
import TaskAttempt from "@/src/models/TaskAttempt";
import {database} from "@/src/databaseConfig/index.native";
import UserInformation from "@/src/models/UserInformation";
import {TaskAttemptStatus} from "@/src/models/TaskAttemptStatus";
import {colors} from "@/src/constants/style";
import {ScrollView, Spinner, YStack} from "tamagui";
import FeedbackForm from "@/src/components/supervisors/feedback/FeedbackForm";
import ResultQRCode from "@/src/components/supervisors/feedback/ResultQRCode";
import TaskDetailsCard from "@/src/components/supervisors/feedback/TaskDetailsCard";

function CaptainFeedbackPage() {
    const route = useRoute();
    const {scannedPayload} = route.params as { scannedPayload: string };

    const [attempt, setAttempt] = useState<TaskAttempt | null>(null);
    const [task, setTask] = useState<Task | null>(null);
    const [signedPayload, setSignedPayload] = useState<string | null>(null);


    useEffect(() => {
        async function fetchTaskData() {
            try {
                console.log("Raw Scanned Payload:", scannedPayload);
                const data = JSON.parse(scannedPayload);
                const attemptId = data.attemptId;

                if (!attemptId) {
                    console.error("JSON parsed, but no 'attemptId' was inside!");
                    return;
                }

                console.log("Looking for attemptId:", attemptId);

                const fetchedAttempt = await database.get<TaskAttempt>('task_attempts')
                    .find(attemptId);

                if (fetchedAttempt && fetchedAttempt.taskId) {
                    const fetchedTask = await database.get<Task>('tasks').find(fetchedAttempt.taskId);

                    setAttempt(fetchedAttempt);
                    setTask(fetchedTask);
                    console.log("Successfully loaded task and attempt!");
                }
            } catch (error) {
                console.error("CRASH REASON:", error);
            }
        }

        fetchTaskData();
    }, []);

    const handleSignTask = async (notes: string, isApproved: boolean) => {
        if (!attempt) return;
        try {
            const users = await database.get<UserInformation>('user_informations')
                .query().fetch();
            const captainProfile = users[0];

            if (captainProfile.role.toLowerCase() !== 'supervisor') {
                console.error("User is not a supervisor");
                return;
            }

            const captainSeabookNr = captainProfile.seafarersBookNr;
            const newStatus = isApproved ?
                TaskAttemptStatus.approved : TaskAttemptStatus.redo;

            await database.write(async () => {
                await attempt.update(record => {
                    record.status = newStatus;
                    record.supervisorNotes = notes;
                    record.signedAt = new Date();
                    record.signedBy = captainSeabookNr;
                });
            });

            const returnData = {
                attemptId: attempt.id,
                status: newStatus,
                notes: notes,
                captainId: captainSeabookNr,
                signature: `signed_by_${captainSeabookNr}`
            };

            setSignedPayload(JSON.stringify(returnData));
        } catch (error) {
            console.error("Error signing task:", error);
        }
    };

    if (!attempt || !task) {
        return (
            <YStack flex={1} justifyContent="center" alignItems="center" backgroundColor={colors.background}>
                <Spinner size="large" color={colors.primary}/>
            </YStack>
        )
    }

    return (
        <ScrollView contentContainerStyle={{padding: 20, paddingBottom: 60}} backgroundColor={colors.background}>
            <TaskDetailsCard task={task} attempts={attempt}/>
            {!signedPayload ? (
                <FeedbackForm onSubmit={handleSignTask}/>
            ) : (
                <ResultQRCode payload={signedPayload}/>
            )}
        </ScrollView>
    )
}

export default CaptainFeedbackPage;