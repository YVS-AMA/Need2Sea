import { Database } from '@nozbe/watermelondb';
import SQLiteAdapter from '@nozbe/watermelondb/adapters/sqlite';
import schema from "./schema";
import ShipType from "../models/ShipType";
import TaskAttempt from "../models/TaskAttempt";
import TaskAttemptMessage from "../models/TaskAttemptMessage";
import TaskShipType from "../models/TaskShipType";
import Task from "../models/Task";
import Device from "../models/Device";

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
        Device,
        ShipType,
        Task,
        TaskAttempt,
        TaskAttemptMessage,
        TaskShipType
    ],
});