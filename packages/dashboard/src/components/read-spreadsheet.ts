export interface SpreadsheetPreview {
    missing: string[]
    rows: string[][]
    total: number
}

const PREVIEW_ROWS = 5

export async function readSpreadsheet(
    file: File,
    columns: readonly string[]
): Promise<SpreadsheetPreview> {
    const { default: readXlsxFile } = await import('read-excel-file/browser')
    const [first] = await readXlsxFile(file)
    const [header = [], ...body] = first?.data ?? []
    const headers = header.map(cell => text(cell).trim())
    const indexes = columns.map(column => headers.indexOf(column))
    const filled = body.filter(row => row.some(cell => text(cell) !== ''))
    return {
        missing: columns.filter((_, index) => indexes[index] === -1),
        rows: filled
            .slice(0, PREVIEW_ROWS)
            .map(row => indexes.map(index => text(row[index]))),
        total: filled.length,
    }
}

function text(
    cell: boolean | Date | null | number | string | undefined
): string {
    if (cell === null || cell === undefined) return ''
    if (cell instanceof Date) return cell.toISOString()
    return String(cell)
}
