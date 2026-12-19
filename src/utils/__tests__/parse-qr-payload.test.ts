import {parseAndValidateQR} from "@/src/utils/parse-qr-payload";

describe("parseAndValidateQR (cadet sign-off request)", () => {
    const valid = () => ({t: "Plan a coastal passage", ca: 1_700_000_000_000, n: "Test Cadet", st: "completed", ts: Date.now()});

    beforeEach(() => jest.spyOn(console, "warn").mockImplementation(() => {}));
    afterEach(() => jest.restoreAllMocks());

    it("accepts a fresh, complete payload", () => {
        const payload = valid();
        expect(parseAndValidateQR(JSON.stringify(payload))).toEqual(payload);
    });

    it("rejects a payload older than 60 seconds", () => {
        const payload = {...valid(), ts: Date.now() - 61_000};
        expect(parseAndValidateQR(JSON.stringify(payload))).toBeNull();
    });

    it("rejects a payload without a task title", () => {
        const {t, ...rest} = valid();
        expect(parseAndValidateQR(JSON.stringify(rest))).toBeNull();
    });

    it("rejects text that is not JSON", () => {
        expect(parseAndValidateQR("https://example.com")).toBeNull();
    });
});
