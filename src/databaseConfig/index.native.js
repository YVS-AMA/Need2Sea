import { Database } from '@nozbe/watermelondb';
import SQLiteAdapter from '@nozbe/watermelondb/adapters/sqlite';
import schema from "./schema";
import ShipType from "@/src/models/ShipType";
import TaskAttempt from "@/src/models/TaskAttempt";
import TaskAttemptMessage from "@/src/models/TaskAttemptMessage";
import TaskShipType from "@/src/models/TaskShipType";
import Task from "@/src/models/Task";
import Journey from "@/src/models/Journey";
import UserInformation from "@/src/models/UserInformation";
import Voyage from "@/src/models/voyages/Voyage";
import ShipInformation from "@/src/models/ShipInformation";
import Competency from "@/src/models/Competency";

const adapter = new SQLiteAdapter({
    schema,
    // migrations,   <----        HOPEFULLY we won't have to do migrations at any point
    dbName: 'TRBDatabase',
    jsi: true,
    onSetUpError: error => {
        console.error('Database setup error:', error);
    },
});

export const database = new Database({
    adapter,
    modelClasses: [
        UserInformation,
        ShipType,
        Journey,
        Task,
        TaskAttempt,
        TaskAttemptMessage,
        TaskShipType,
        Competency,
        ShipInformation,
        Voyage
    ],
});