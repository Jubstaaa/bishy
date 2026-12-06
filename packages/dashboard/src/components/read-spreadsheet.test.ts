import { describe, expect, it } from 'vitest'
import writeXlsxFile, { type Row } from 'write-excel-file/node'

import { readSpreadsheet } from './read-spreadsheet'

async function xlsx(rows: Row[]) {
    const buffer = await writeXlsxFile(rows).toBuffer()
    return new File([new Uint8Array(buffer)], 'stocks.xlsx')
}

describe('readSpreadsheet', () => {
    it('reads the asked columns in their order and skips empty rows', async () => {
        const file = await xlsx([
            [{ value: 'Value' }, { value: 'Note' }, { value: 'ProductCode' }],
            [{ value: 'AAAA' }, { value: 'x' }, { value: 'GIFT-500' }],
            [null, null, null],
            [{ value: 1234 }, null, { value: 'GIFT-100' }],
        ])
        expect(await readSpreadsheet(file, ['ProductCode', 'Value'])).toEqual({
            missing: [],
            rows: [
                ['GIFT-500', 'AAAA'],
                ['GIFT-100', '1234'],
            ],
            total: 2,
        })
    })

    it('reports the columns the header row lacks', async () => {
        const file = await xlsx([[{ value: 'Value' }], [{ value: 'AAAA' }]])
        const preview = await readSpreadsheet(file, ['ProductCode', 'Value'])
        expect(preview.missing).toEqual(['ProductCode'])
    })

    it('rejects a file that is not a spreadsheet', async () => {
        await expect(
            readSpreadsheet(new File(['bishy'], 'stocks.xlsx'), ['Value'])
        ).rejects.toThrow()
    })
})
