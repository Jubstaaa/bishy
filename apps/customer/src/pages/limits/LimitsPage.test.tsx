import { screen, within } from '@testing-library/react'
import { http, HttpResponse } from 'msw'
import { describe, expect, it } from 'vitest'

import { API_URL, useMockedApp } from '@/testing'

describe('fees and limits', () => {
    const app = useMockedApp()

    it('shows the limits and the fees of the account', async () => {
        app.mock.state.signedIn = true
        app.open('/limits')

        const outgoing = (await screen.findByText('Para çıkışı')).closest('li')!
        expect(within(outgoing).getByText('₺50.000,00')).toBeTruthy()
        expect(within(outgoing).getByText('₺250.000,00')).toBeTruthy()
        const incoming = screen.getByText('Para girişi').closest('li')!
        expect(within(incoming).getAllByText('Sınırsız')).toHaveLength(2)
        expect(screen.getByText('Ücretsiz')).toBeTruthy()
        expect(screen.getByText('₺5,00')).toBeTruthy()
    })

    it('says so when the limits cannot be loaded', async () => {
        app.mock.state.signedIn = true
        app.server.use(
            http.get(`${API_URL}/Customer/Accounts/Default/Limits`, () =>
                HttpResponse.json([])
            )
        )
        app.open('/limits')

        expect(await screen.findByRole('alert')).toBeTruthy()
    })
})
