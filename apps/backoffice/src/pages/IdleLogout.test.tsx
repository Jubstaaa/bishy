import type { ComponentProps } from 'react'

import { IdleLogout } from '@bishy/dashboard'
import { QueryClient } from '@tanstack/react-query'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { describe, expect, it, vi } from 'vitest'
import { axe } from 'vitest-axe'

type Session = ComponentProps<typeof IdleLogout>['services']['session']

const TIMEOUT_MS = 1200
const PROMPT_MS = 800

function setup(reauthStatus: 'idle' | 'password' = 'idle') {
    const state = { status: reauthStatus }
    const logout = vi.fn(() => Promise.resolve())
    const session = {
        logout,
        reauth: { getState: () => state, subscribe: () => () => undefined },
    } as unknown as Session
    render(
        <MemoryRouter>
            <IdleLogout
                enabled
                promptMs={PROMPT_MS}
                services={{ queryClient: new QueryClient(), session }}
                timeoutMs={TIMEOUT_MS}
            />
        </MemoryRouter>
    )
    return logout
}

const warning = () =>
    screen.findByRole('alertdialog', { name: 'Oturumun kapanmak üzere' })

describe('idle logout', () => {
    it('warns before the timeout and signs out when nobody answers', async () => {
        const logout = setup()
        expect(screen.queryByRole('alertdialog')).toBeNull()

        await warning()
        expect(logout).not.toHaveBeenCalled()

        await waitFor(() => {
            expect(logout).toHaveBeenCalledOnce()
        })
    })

    it('keeps the session when the user chooses to stay', async () => {
        const logout = setup()
        await warning()

        await userEvent.click(
            screen.getByRole('button', { name: 'Oturumu sürdür' })
        )

        await waitFor(() => {
            expect(screen.queryByRole('alertdialog')).toBeNull()
        })
        await new Promise(resolve => setTimeout(resolve, PROMPT_MS))
        expect(logout).not.toHaveBeenCalled()
    })

    it('signs out at once from the warning', async () => {
        const logout = setup()
        await warning()

        await userEvent.click(screen.getByRole('button', { name: 'Çıkış yap' }))

        await waitFor(() => {
            expect(logout).toHaveBeenCalledOnce()
        })
    })

    it('stands down while the re-authentication dialog is open', async () => {
        const logout = setup('password')

        await new Promise(resolve => setTimeout(resolve, TIMEOUT_MS + 300))

        expect(screen.queryByRole('alertdialog')).toBeNull()
        expect(logout).not.toHaveBeenCalled()
    })

    it('has no axe violations in the warning', async () => {
        setup()
        const dialog = await warning()
        expect((await axe(dialog)).violations).toEqual([])
    })
})
