// yes it's small, but that's because QR codes have limited capacity
export type CaptainFeedbackQRPayload = {
    t:  string   // task title
    n:  string   // user name
    st: string   // status
    no: string  // notes
    sig: string // signature
    ts: number   // generated_at — for expiry check and to set as signed at
}