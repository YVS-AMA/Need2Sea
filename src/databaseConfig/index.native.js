import { Database } from '@nozbe/watermelondb';
import SQLiteAdapter from '@nozbe/watermelondb/adapters/sqlite';
import schema from "./schema";
import migrations from "./migrations";
import ShipType from "@/src/models/ShipType";
import TaskAttempt from "@/src/models/TaskAttempt";
import TaskAttemptMessage from "@/src/models/TaskAttemptMessage";
import TaskShipType from "@/src/models/TaskShipType";
import Task from "@/src/models/Task";
import Journey from "@/src/models/Journey";
import UserInformation from "@/src/models/UserInformation";
import Voyage from "@/src/models/voyages/Voyage";
import ShipInformation from "@/src/models/ShipInformation";
import Competence from "@/src/models/Competence";

const adapter = new SQLiteAdapter({
    schema,
    // Migrations let a schema change upgrade the existing local database
    // instead of wiping it. Every schema version bump needs a matching step
    // in ./migrations.ts; without one, local training records would be lost.
    migrations,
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
        Competence,
        ShipInformation,
        Voyage
    ],
});