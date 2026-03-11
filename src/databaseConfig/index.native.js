import { Database } from '@nozbe/watermelondb';
import SQLiteAdapter from '@nozbe/watermelondb/adapters/sqlite';
import schema from "./schema";
import ShipType from "@/src/models/ShipType";
import TaskAttempt from "@/src/models/TaskAttempt";
import TaskAttemptMessage from "@/src/models/TaskAttemptMessage";
import TaskShipType from "@/src/models/TaskShipType";
import Task from "@/src/models/Task";
import UserInformation from "@/src/models/UserInformation";
import Voyage from "@/src/models/voyages/Voyage";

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
        Task,
        TaskAttempt,
        TaskAttemptMessage,
        TaskShipType,
        Voyage
    ],
});