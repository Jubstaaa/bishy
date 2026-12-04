import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'

import { API_URL, useMockedApp } from '@/testing'

describe('bank BINs', () => {
    const app = useMockedApp()

    it('lists the BINs with their bank and has no axe violations', async () => {
        app.mock.state.signedIn = true
        app.open('/bank-bins')
        expect(await screen.findByText('540667')).toBeTruthy()
        expect(screen.getByText('Garanti BBVA')).toBeTruthy()
        expect((await axe(document.body)).violations).toEqual([])
    })

    it('creates a BIN for the chosen bank', async () => {
        let body: unknown
        app.server.use(
            http.post(`${API_URL}/Employee/BankBins`, async ({ request }) => {
                body = await request.json()
                return HttpResponse.json('bb000000-0000-4000-8000-000000000099')
            })
        )
        app.mock.state.signedIn = true
        app.open('/bank-bins/create')

        await userEvent.click(
            await screen.findByRole('combobox', { name: /Banka/ })
        )
        await userEvent.click(
            await screen.findByRole('option', { name: 'İş Bankası' })
        )
        await userEvent.type(screen.getByLabelText('BIN'), '454360')
        await userEvent.click(screen.getByRole('button', { name: 'Kaydet' }))

        expect(
            await screen.findByRole('heading', { name: "Banka BIN'leri" })
        ).toBeTruthy()
        expect(body).toMatchObject({
            bankId: 'ba000000-0000-4000-8000-000000000002',
            bin: '454360',
            panLength: 16,
        })
    })
})
