import { IdleLogout } from '@bishy/dashboard'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { createServices } from '@/services'
import { API_URL } from '@/testing'

describe('idle logout with the customer services', () => {
    beforeEach(() => {
        vi.useFakeTimers({ shouldAdvanceTime: true })
    })
    afterEach(() => {
        vi.useRealTimers()
    })

    it('warns before signing out, so the customer session does not keep it disabled', async () => {
        const services = createServices(API_URL)
        render(
            <MemoryRouter>
                <IdleLogout
                    enabled
                    promptMs={800}
                    services={services}
                    timeoutMs={1200}
                />
            </MemoryRouter>
        )

        await vi.advanceTimersByTimeAsync(500)

        expect(
            await screen.findByRole('alertdialog', {
                name: 'Oturumun kapanmak üzere',
            })
        ).toBeTruthy()
        services.dispose()
    })
})
