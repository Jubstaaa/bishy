import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'

import { API_URL, useMockedApp } from '@/testing'

describe('products', () => {
    const app = useMockedApp()

    it('lists products without axe violations', async () => {
        app.mock.state.signedIn = true
        app.open('/products')
        expect(await screen.findByText('Hediye kartı 500 TL')).toBeTruthy()
        expect(screen.getByText('Hediye kartı')).toBeTruthy()
        expect((await axe(document.body)).violations).toEqual([])
    })

    it('shows the localized images of a product', async () => {
        app.mock.state.signedIn = true
        app.open('/products/show/9a000000-0000-4000-8000-000000000001')
        expect(await screen.findByText('GIFT-500')).toBeTruthy()
        expect(document.querySelectorAll('img[src*="hediye"]')).toHaveLength(2)
    })

    it('creates a product with its code, points and Turkish name', async () => {
        let body: {
            amount?: number
            code?: string
            localizations?: { name?: string }[]
        } = {}
        app.server.use(
            http.post(`${API_URL}/Employee/Products`, async ({ request }) => {
                body = (await request.json()) as typeof body
                return HttpResponse.json('new-product')
            })
        )
        app.mock.state.signedIn = true
        app.open('/products/create')
        await userEvent.type(await screen.findByLabelText('Kod'), 'GIFT-100')
        await userEvent.type(screen.getByLabelText('Puan'), '100')
        await userEvent.type(screen.getByLabelText('Ad'), 'Hediye kartı 100 TL')
        await userEvent.type(screen.getByLabelText('Açıklama'), 'Dijital kart')
        expect((await axe(document.body)).violations).toEqual([])
        await userEvent.click(screen.getByRole('button', { name: 'Kaydet' }))

        await expect.poll(() => body.code).toBe('GIFT-100')
        expect(body.amount).toBe(100)
        expect(body.localizations?.[0]?.name).toBe('Hediye kartı 100 TL')
    })
})
