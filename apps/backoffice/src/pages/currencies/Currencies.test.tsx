import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'

import { API_URL, useMockedApp } from '@/testing'

const TRY_ID = '6c0b7f3e-0000-4000-8000-000000000001'

describe('currencies', () => {
    const app = useMockedApp()

    it('lists the currencies and has no axe violations', async () => {
        app.mock.state.signedIn = true
        app.open('/currencies')
        expect(await screen.findByText('Türk Lirası')).toBeTruthy()
        expect((await axe(document.body)).violations).toEqual([])
    })

    it('shows the colours and the localized titles', async () => {
        app.mock.state.signedIn = true
        app.open(`/currencies/show/${TRY_ID}`)
        expect(await screen.findByText('Türkçe: Hesap başlığı')).toBeTruthy()
        expect(screen.getAllByTitle('#008cff').length).toBeGreaterThan(0)
        expect((await axe(document.body)).violations).toEqual([])
    })

    it('has an accessible edit form with the colour lists', async () => {
        app.mock.state.signedIn = true
        app.open(`/currencies/edit/${TRY_ID}`)
        expect(await screen.findByLabelText('Kod')).toBeTruthy()
        expect(screen.getByLabelText('Açık tema renkleri 1')).toBeTruthy()
        expect((await axe(document.body)).violations).toEqual([])
    })

    it('saves the colours as plain numbers', async () => {
        let body: Record<string, unknown> = {}
        app.server.use(
            http.put(
                `${API_URL}/Employee/Currencies/:id`,
                async ({ request }) => {
                    body = (await request.json()) as typeof body
                    return new HttpResponse(null, { status: 204 })
                }
            )
        )
        app.mock.state.signedIn = true
        app.open(`/currencies/edit/${TRY_ID}`)
        await userEvent.click(
            await screen.findByRole('button', { name: 'Kaydet' })
        )
        await waitFor(() => {
            expect(body).toHaveProperty('code', 'TRY')
        })
        expect(body.accountLightGradientColors).toEqual([
            4278226175, 4283215696,
        ])
    })
})
