import {TaskAttemptStatus} from "@/src/models/TaskAttemptStatus";
import {database} from "@/src/databaseConfig/index.native";
import TaskAttempt from "@/src/models/TaskAttempt";


const DUMMY_CAPTAINS = [
    { seafarersBookNr: "SB-10042", name: "Capt. Morrison" },
    { seafarersBookNr: "SB-20187", name: "Capt. BlueEye" },
    { seafarersBookNr: "SB-33901", name: "Capt. Megan" },
];

const APPROVED_NOTES = [
    "Excellent execution. Clean and precise throughout.",
    "Well done, showed strong situational awareness.",
    "All criteria met. Very confident performance.",
    "Solid work. No corrections needed.",
    "Great attention to detail and procedure compliance.",
    "Outstanding. Ready to progress to the next level.",
];

const REDO_NOTES = [
    "Review CPR compression depth before resubmitting.",
    "Chart plotting was slightly off, practice the bearing calculation.",
    "Communication protocol not fully followed. Revisit the radio procedure.",
    "Safety checklist was incomplete. Redo with full documentation.",
];

function pickRandom<T>(arr: T[]): T {
    return arr[Math.floor(Math.random() * arr.length)];
}

function buildCaptainPayload(
    attemptId: string,
    status: TaskAttemptStatus,
    notes: string,
    captainId: string
): string {
    return JSON.stringify({
        attemptId,
        status,
        notes,
        captainId,
        signature: `signed_by_${captainId}`,
    });
}

async function seedFeedbackQRPayloads() {
    try {
        const attemptCollection = database.collections.get<TaskAttempt>("task_attempts");

        const allAttempts = await attemptCollection.query().fetch();

        if (allAttempts.length === 0) {
            console.log("No task attempts found. Run seedTaskAttempts() first.");
            return;
        }

        const targets = allAttempts.slice(0, 10);

        console.log("  DUMMY CAPTAIN QR PAYLOADS — paste into your QR scanner");

        targets.forEach((attempt, index) => {
            const captain   = pickRandom(DUMMY_CAPTAINS);
            const isApproved = index < 7;
            const status    = isApproved ? TaskAttemptStatus.approved
                : TaskAttemptStatus.redo;
            const notes     = isApproved ? pickRandom(APPROVED_NOTES) : pickRandom(REDO_NOTES);

            const payload = buildCaptainPayload(attempt.id, status, notes, captain.seafarersBookNr);

            console.log(` payload ->  ${payload}`);
        });

    } catch (error) {
        console.error("Error in seedFeedbackQRPayloads:", error);
        throw error;
    }
}

export default seedFeedbackQRPayloads;