import {database} from "@/src/databaseConfig/index.native";
import {TaskAttemptStatus} from "@/src/models/TaskAttemptStatus";

async function seedTaskAttempts() {
    try {
        const attemptCollection = database.collections.get('task_attempts');
        const taskCollection = database.collections.get('tasks');

        const existingCount = await attemptCollection.query().fetchCount();
        if (existingCount > 0) {
            console.log(`Task attempts already seeded (${existingCount} records). Skipping.`);
            return;
        }

        console.log('Seeding task attempts...');

        const allTasks = await taskCollection.query().fetch();

        if (allTasks.length === 0) {
            console.log('No tasks found! Skipping attempt seeding.');
            return;
        }

        const tasksToSeed = allTasks.slice(0, 10);

        await database.write(async () => {
            const records = tasksToSeed.map((task, index) =>
                attemptCollection.prepareCreate((rec: any) => {
                    const createdTime = new Date();
                    const randomHours = Math.floor(Math.random() * 4) + 1;
                    const completedTime = new Date(createdTime.getTime() + (randomHours * 60 * 60 * 1000));

                    rec._raw.id = `test_attempt_${index + 1}`;
                    rec.taskId = task.id;
                    rec.status = TaskAttemptStatus.awaiting_approval;
                    rec.supervisorNotes = null;
                    rec.signedAt = null;
                    rec.signedBy = null;
                    rec.createdAt = createdTime;
                    rec.completedAt = completedTime;
                    rec.updatedAt = createdTime;
                })
            );

            await database.batch(...records);
            console.log(`Seeded ${records.length} task attempts for the Captain to sign!`);
        });

    } catch (error) {
        console.error('Error in seedTaskAttempts:', error);
        throw error;
    }
}

export default seedTaskAttempts;