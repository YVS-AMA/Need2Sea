import {StudentQRPayload} from "@/src/models/StudentQRPayload";

const MAX_AGE_MS = 60 * 1000

export function parseAndValidateQR(raw: string): StudentQRPayload | null {
    try {
        const data = JSON.parse(raw) as StudentQRPayload
        const age = Date.now() - data.ts

        if (age > MAX_AGE_MS) throw new Error('QR code expired')
        if (!data.t || !data.n || !data.st) throw new Error('Malformed payload')

        return data
    } catch (e) {
        console.warn('Invalid QR scan:', e)
        return null
    }
}