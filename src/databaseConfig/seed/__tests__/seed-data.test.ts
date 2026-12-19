import fs from "fs";
import path from "path";
import {parseCSV} from "@/src/databaseConfig/seed/csvParser";

// Guards the reference data that is seeded into every install.
const read = (file: string) =>
    fs.readFileSync(path.join(__dirname, "../../../../assets/seed-data", file), "utf8");

describe("seed data", () => {
    it("contains the 8 deck competencies", () => {
        const rows = parseCSV<{Competence_no: string; Competence: string}>(read("competencies.csv"), ",");
        expect(rows).toHaveLength(8);
        rows.forEach(r => expect(r.Competence.trim()).not.toBe(""));
    });

    it("contains the 68 deck tasks of TRB section 7, each with a competence and ship types", () => {
        const rows = parseCSV<Record<string, string>>(read("section_7_tasks_with_compatible_ship_types.csv"), ",");
        expect(rows).toHaveLength(68);
        rows.forEach(r => {
            expect(r.Task.trim()).not.toBe("");
            expect(Number(r.Competence_no)).toBeGreaterThan(0);
            expect(r.Compatible_ship_types.trim()).not.toBe("");
        });
    });

    it("gives every section 7 task a unique competence/task number", () => {
        const rows = parseCSV<Record<string, string>>(read("section_7_tasks_with_compatible_ship_types.csv"), ",");
        const keys = rows.map(r => `${r.Competence_no}.${r.Task_no}`);
        expect(new Set(keys).size).toBe(keys.length);
    });

    it("contains the steering certificate tasks", () => {
        const rows = parseCSV<Record<string, string>>(read("steering_certificate_tasks.csv"), ",");
        expect(rows.length).toBeGreaterThan(0);
    });
});
