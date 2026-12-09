import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { DownloadButton } from './download-button'

function renderButton(
    call: Parameters<typeof DownloadButton>[0]['download']['call'],
    query: null | Parameters<typeof DownloadButton>[0]['query'] = {
        Status: 1,
    }
) {
    return render(
        <QueryClientProvider client={new QueryClient()}>
            <DownloadButton
                download={{ call, fileName: 'Rapor.xlsx' }}
                query={query ?? undefined}
            />
        </QueryClientProvider>
    )
}

describe('DownloadButton', () => {
    afterEach(() => {
        vi.restoreAllMocks()
        vi.unstubAllGlobals()
    })

    it('requests the file as a blob with the query and saves it under the fixed name', async () => {
        const blob = new Blob(['x'])
        const call = vi.fn().mockResolvedValue({ data: blob })
        const createObjectURL = vi.fn(() => 'blob:x')
        vi.stubGlobal('URL', { createObjectURL, revokeObjectURL: vi.fn() })
        const click = vi
            .spyOn(HTMLAnchorElement.prototype, 'click')
            .mockImplementation(() => undefined)
        renderButton(call)

        fireEvent.click(screen.getByRole('button', { name: 'Excel indir' }))

        await waitFor(() => {
            expect(click).toHaveBeenCalledOnce()
        })
        expect(call).toHaveBeenCalledWith({
            parseAs: 'blob',
            query: { Status: 1 },
            throwOnError: true,
        })
        expect(createObjectURL).toHaveBeenCalledWith(blob)
    })

    it('sends no query to an endpoint that takes no parameters', async () => {
        const call = vi.fn().mockResolvedValue({ data: new Blob(['x']) })
        vi.stubGlobal('URL', {
            createObjectURL: vi.fn(() => 'blob:x'),
            revokeObjectURL: vi.fn(),
        })
        vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(
            () => undefined
        )
        renderButton(call, null)

        fireEvent.click(screen.getByRole('button', { name: 'Excel indir' }))

        await waitFor(() => {
            expect(call).toHaveBeenCalledWith({
                parseAs: 'blob',
                query: undefined,
                throwOnError: true,
            })
        })
    })

    it('shows a busy button while downloading', async () => {
        let finish: (value: { data: Blob }) => void = () => undefined
        const call = vi.fn(
            () =>
                new Promise<{ data: Blob }>(resolve => {
                    finish = resolve
                })
        )
        renderButton(call)

        fireEvent.click(screen.getByRole('button', { name: 'Excel indir' }))

        expect(
            (
                await screen.findByRole<HTMLButtonElement>('button', {
                    name: 'İndiriliyor',
                })
            ).disabled
        ).toBe(true)
        finish({ data: new Blob() })
    })

    it('tells the user when the download fails', async () => {
        renderButton(vi.fn().mockRejectedValue(new Error('boom')))

        fireEvent.click(screen.getByRole('button', { name: 'Excel indir' }))

        expect((await screen.findByRole('alert')).textContent).toBe(
            'Dosya indirilemedi. Tekrar dene.'
        )
    })
})
