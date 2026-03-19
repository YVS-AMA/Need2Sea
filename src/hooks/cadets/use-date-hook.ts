export function parseDate(str: string): Date | null {
    const clean = str.replace(/-/g, '/');
    const [d, m, y] = clean.split('/').map(Number);
    if (!d || !m || !y || y < 2000) return null;
    const date = new Date(y, m - 1, d);
    return isNaN(date.getTime()) ? null : date;
}

export function applyTime(base: Date, hhmm: string): Date {
    const [h = 0, m = 0] = hhmm.split(':').map(Number);
    const d = new Date(base);
    d.setHours(h, m, 0, 0);
    return d;
}
