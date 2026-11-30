import { TRY_CURRENCY } from '@bishy/mocks'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { describe, expect, it } from 'vitest'

import { API_URL, useMockedApp } from '@/testing'

describe('money flow expiry', () => {
    const app = useMockedApp()

    it('returns to the first step with a message once the session expired', async () => {
        let cancelled = 0
        app.server.use(
            http.post(`${API_URL}/Customer/Transfers/Withdraw`, () =>
                HttpResponse.json({
                    currency: TRY_CURRENCY,
                    darkImageUrl: {},
                    expireDate: '2020-01-01T00:00:00Z',
                    lightImageUrl: {},
                    name: 'Garanti BBVA',
                    token: 'withdraw-token',
                })
            ),
            http.put(`${API_URL}/Customer/Transfers/Withdraw/Cancel`, () => {
                cancelled += 1
                return HttpResponse.json({})
            })
        )
        app.mock.state.signedIn = true
        app.open('/withdraw')
        await userEvent.click(
            await screen.findByRole('button', { name: /Garanti BBVA/u })
        )

        expect(await screen.findByText('İşlem süresi doldu.')).toBeTruthy()
        expect(
            await screen.findByRole('button', { name: /Garanti BBVA/u })
        ).toBeTruthy()
        expect(cancelled).toBe(1)
    })
})
