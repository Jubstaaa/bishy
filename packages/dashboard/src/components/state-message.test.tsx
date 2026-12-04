import { ApiError } from '@bishy/auth'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { axe } from 'vitest-axe'

import { StateMessage } from './state-message'

describe('StateMessage error state', () => {
    it('keeps the generic copy and a retry when no error is given', async () => {
        const onRetry = vi.fn()
        render(<StateMessage isError onRetry={onRetry} />)
        expect(screen.getByText('Veriler yüklenemedi')).toBeTruthy()
        await userEvent.click(screen.getByRole('button', { name: /Tekrar/ }))
        expect(onRetry).toHaveBeenCalledOnce()
    })

    it('explains a network failure and offers a retry', async () => {
        const { container } = render(
            <StateMessage
                error={new TypeError('Failed to fetch')}
                isError
                onRetry={vi.fn()}
            />
        )
        expect(screen.getByText(/Bağlantı kurulamadı/)).toBeTruthy()
        expect(screen.getByRole('button', { name: /Tekrar/ })).toBeTruthy()
        expect((await axe(container)).violations).toEqual([])
    })

    it('shows the no-permission state for a 403 without a retry', async () => {
        const { container } = render(
            <StateMessage
                error={new ApiError(403, 'x')}
                isError
                onRetry={vi.fn()}
            />
        )
        expect(screen.getByText('Yetkin yok')).toBeTruthy()
        expect(screen.getByText('Bu işlem için yetkin yok.')).toBeTruthy()
        expect(screen.queryByRole('button')).toBeNull()
        expect((await axe(container)).violations).toEqual([])
    })
})
