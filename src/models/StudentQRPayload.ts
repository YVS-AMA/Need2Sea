// yes it's small, but that's because QR codes have limited capacity
export type StudentQRPayload = {
    t:  string   // task title
    ca: number   // completed_at (unix timestamp ms)
    n:  string   // user name
    st: string   // status
    ts: number   // generated_at — for expiry check
}