import Papa from 'papaparse'

export function parseCSV<T = any>(csv: string, delimeter: string): T[] {
    const parsed = Papa.parse(csv, {
        header: true,
        skipEmptyLines: true,
        delimiter: delimeter
    })

    return parsed.data as T[]
}