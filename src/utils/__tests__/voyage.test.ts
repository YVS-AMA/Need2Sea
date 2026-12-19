import {formatHours, sumHoursForType} from "@/src/utils/voyage";
import {VoyageType} from "@/src/models/voyages/VoyageType";
import type Voyage from "@/src/models/voyages/Voyage";

describe("formatHours", () => {
    it("shows zero as 0h", () => {
        expect(formatHours(0)).toBe("0h");
    });

    it("shows whole hours without minutes", () => {
        expect(formatHours(3)).toBe("3h");
    });

    it("shows hours and minutes", () => {
        expect(formatHours(1.5)).toBe("1h 30m");
    });

    it("rounds up to the next hour instead of showing 60 minutes", () => {
        expect(formatHours(1.999)).toBe("2h");
    });

    it("never shows a negative duration", () => {
        expect(formatHours(-2)).toBe("0h");
    });
});

describe("sumHoursForType", () => {
    const types = Object.values(VoyageType);
    const voyage = (voyageType: VoyageType, durationInHours: number) =>
        ({voyageType, durationInHours}) as unknown as Voyage;

    it("adds up only the voyages of the requested steering mode", () => {
        const [first, second] = types;
        const voyages = [voyage(first, 2), voyage(second, 5), voyage(first, 1.5)];
        expect(sumHoursForType(voyages, first)).toBe(3.5);
    });

    it("returns 0 when there are no voyages", () => {
        expect(sumHoursForType([], types[0])).toBe(0);
    });
});
