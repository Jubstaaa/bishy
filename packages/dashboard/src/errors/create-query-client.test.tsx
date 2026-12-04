import { ApiError } from '@bishy/auth'
import { MutationObserver, onlineManager } from '@tanstack/react-query'
import { act, render, screen } from '@testing-library/react'
import { toast } from 'sonner'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe } from 'vitest-axe'

import { OfflineBanner } from '../components/offline-banner'
import { createQueryClient } from './create-query-client'

vi.mock('sonner', () => ({
    toast: Object.assign(vi.fn(), { error: vi.fn(), success: vi.fn() }),
}))

function runMutation(
    options: Partial<ConstructorParameters<typeof MutationObserver>[1]> & {
        error?: unknown
    }
) {
    const client = createQueryClient()
    const observer = new MutationObserver(client, {
        mutationFn: () =>
            Promise.reject(
                options.error instanceof Error
                    ? options.error
                    : new ApiError(500, 'x')
            ),
        ...options,
    })
    return observer.mutate(undefined).catch(() => undefined)
}

afterEach(() => {
    vi.clearAllMocks()
    onlineManager.setOnline(true)
})

describe('query client', () => {
    it('toasts a mutation failure with the classified message', async () => {
        await runMutation({
            error: new ApiError(409, 'x', { body: { error: 'Zaten var.' } }),
        })
        expect(toast.error).toHaveBeenCalledWith(
            'Zaten var.',
            expect.anything()
        )
    })

    it('warns about an uncertain outcome for money flows', async () => {
        await runMutation({
            error: new TypeError('Failed to fetch'),
            meta: { moneyFlow: true },
        })
        expect(toast.error).toHaveBeenCalledWith(
            'İşlem sonucu belirsiz, işlemlerini kontrol et.',
            expect.anything()
        )
    })

    it('stays quiet when the caller handles the error or asks for silence', async () => {
        await runMutation({ meta: { silent: true } })
        await runMutation({ onError: () => undefined })
        expect(toast.error).not.toHaveBeenCalled()
    })

    it('does not retry a 4xx query but retries a 5xx up to twice', async () => {
        const retry = createQueryClient().getDefaultOptions().queries?.retry
        if (typeof retry !== 'function')
            throw new TypeError('retry policy missing')
        expect(retry(0, new ApiError(404, 'x'))).toBe(false)
        expect(retry(0, new ApiError(500, 'x'))).toBe(true)
        expect(retry(2, new ApiError(500, 'x'))).toBe(false)
        expect(retry(0, new TypeError('Failed to fetch'))).toBe(true)
    })
})

describe('OfflineBanner', () => {
    it('shows only while offline and has no a11y violations', async () => {
        const { container } = render(<OfflineBanner />)
        expect(screen.queryByRole('status')).toBeNull()
        act(() => onlineManager.setOnline(false))
        expect(await screen.findByText(/İnternet bağlantın yok/)).toBeTruthy()
        expect((await axe(container)).violations).toEqual([])
        act(() => onlineManager.setOnline(true))
        expect(screen.queryByRole('status')).toBeNull()
    })
})
