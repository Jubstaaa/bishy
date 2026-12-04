import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { SpreadsheetButton } from './spreadsheet-button'

const writeExcelFile = vi.hoisted(() =>
    vi.fn((_rows: unknown[][]) => ({
        toBlob: () => Promise.resolve(new Blob()),
    }))
)

vi.mock('write-excel-file/browser', () => ({ default: writeExcelFile }))

const rows = [
    { label: 'Yeni kullanıcı', value: 79 },
    { label: 'Transfer tutarı', value: 54_800 },
]

function renderButton(items: typeof rows | undefined) {
    render(
        <QueryClientProvider client={new QueryClient()}>
            <SpreadsheetButton
                fileName="Dashboard.xlsx"
                headers={['Gösterge', 'Değer']}
                rows={items}
            />
        </QueryClientProvider>
    )
}

describe('spreadsheet button', () => {
    beforeEach(() => {
        writeExcelFile.mockClear()
        URL.createObjectURL = vi.fn(() => 'blob:sheet')
        URL.revokeObjectURL = vi.fn()
    })

    it('writes a header row and one row per entry, then saves the file', async () => {
        const download = vi
            .spyOn(HTMLAnchorElement.prototype, 'click')
            .mockImplementation(() => undefined)
        renderButton(rows)

        fireEvent.click(screen.getByRole('button', { name: 'Excel indir' }))

        await waitFor(() => {
            expect(download).toHaveBeenCalledOnce()
        })
        const written = writeExcelFile.mock.calls[0]?.[0] ?? []
        expect(written).toHaveLength(3)
        expect(written[0]).toEqual([
            { fontWeight: 'bold', type: String, value: 'Gösterge' },
            { fontWeight: 'bold', type: String, value: 'Değer' },
        ])
        expect(written[2]).toEqual([
            { type: String, value: 'Transfer tutarı' },
            { type: Number, value: 54_800 },
        ])
    })

    it('is disabled until the data has loaded', () => {
        renderButton(undefined)

        expect(
            screen.getByRole('button', { name: 'Excel indir' })
        ).toHaveProperty('disabled', true)
    })
})
