import { customerProfile } from '@bishy/mocks'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { API_URL, useMockedApp } from '@/testing'

describe('fortune wheel', () => {
    const app = useMockedApp()

    afterEach(() => {
        vi.restoreAllMocks()
    })

    function profileWith(overrides: Record<string, unknown>) {
        app.server.use(
            http.get(`${API_URL}/Customer/Users/Profile`, () =>
                HttpResponse.json({ ...customerProfile, ...overrides })
            )
        )
    }

    it('spins, announces the points won and lists the history', async () => {
        vi.spyOn(window, 'matchMedia').mockImplementation(
            query =>
                ({
                    addEventListener: vi.fn(),
                    addListener: vi.fn(),
                    matches: query.includes('reduced-motion'),
                    removeEventListener: vi.fn(),
                    removeListener: vi.fn(),
                }) as unknown as MediaQueryList
        )
        app.mock.state.signedIn = true
        app.open('/wheel')

        await userEvent.click(
            await screen.findByRole('button', { name: 'Çevirmek İçin Dokun' })
        )

        expect((await screen.findByRole('status')).textContent).toBe(
            '100 Puan Kazandın'
        )
        expect(screen.getByText('Toplam Puan 1.840')).toBeTruthy()
        expect((await screen.findAllByText('Pas')).length).toBeGreaterThan(0)
    })

    it('shows the countdown instead of the spin button while waiting', async () => {
        profileWith({
            fortuneWheelSpinDate: new Date(
                Date.now() + 3_600_000
            ).toISOString(),
        })
        app.mock.state.signedIn = true
        app.open('/wheel')

        expect(await screen.findByText(/Sonraki çevirme: 0[01]:/u)).toBeTruthy()
        expect(
            screen.queryByRole('button', { name: 'Çevirmek İçin Dokun' })
        ).toBeNull()
    })

    it('asks for both agreements before the first spin', async () => {
        let accepted = false
        profileWith({ isFortuneWheelAgreementAccepted: false })
        app.server.use(
            http.post(
                `${API_URL}/Customer/UserFortuneWheels/AcceptAgreements`,
                () => {
                    accepted = true
                    return new HttpResponse(null, { status: 204 })
                }
            )
        )
        app.mock.state.signedIn = true
        app.open('/wheel')

        await userEvent.click(
            await screen.findByRole('button', { name: 'Onayla' })
        )
        expect(
            await screen.findByText(/anlaşmaları kabul etmelisin/u)
        ).toBeTruthy()
        expect(accepted).toBe(false)

        for (const box of screen.getAllByRole('checkbox'))
            await userEvent.click(box)
        await userEvent.click(screen.getByRole('button', { name: 'Onayla' }))

        await vi.waitFor(() => {
            expect(accepted).toBe(true)
        })
    })
})
