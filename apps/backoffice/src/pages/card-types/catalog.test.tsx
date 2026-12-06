import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'

import { API_URL, useMockedApp } from '@/testing'

const PNG_BYTES = Uint8Array.from([137, 80, 78, 71])

describe('card types, organizations and their categories', () => {
    const app = useMockedApp()

    it('lists the card types without axe violations', async () => {
        app.mock.state.signedIn = true
        app.open('/card-types')
        expect(await screen.findByText('BISHY-001')).toBeTruthy()
        expect((await axe(document.body)).violations).toEqual([])
    })

    it('crops an image for the Turkish text of a new card type', async () => {
        let body: Record<string, unknown> = {}
        app.server.use(
            http.post(`${API_URL}/Employee/CardTypes`, async ({ request }) => {
                body = (await request.json()) as typeof body
                return HttpResponse.json('c3000000-0000-4000-8000-000000000099')
            })
        )
        app.mock.state.signedIn = true
        app.open('/card-types/create')

        await userEvent.type(
            await screen.findByLabelText('Ürün kodu'),
            'BISHY-002'
        )
        await userEvent.type(screen.getByLabelText('Ad'), 'Bishy Sanal')
        await userEvent.type(screen.getByLabelText('Açıklama'), 'Sanal kart')
        await userEvent.upload(
            screen.getByLabelText('Görsel', { selector: 'input' }),
            new File([PNG_BYTES], 'card.png', { type: 'image/png' })
        )
        await screen.findByRole('dialog', { name: 'Görseli kırp' })
        await userEvent.click(screen.getByRole('button', { name: 'Vazgeç' }))
        await userEvent.click(
            screen.getByRole('switch', { name: 'Sanal kart' })
        )
        await userEvent.click(screen.getByRole('button', { name: 'Kaydet' }))

        expect(
            await screen.findByRole('heading', { name: 'Kart tipleri' })
        ).toBeTruthy()
        expect(body).toMatchObject({
            isVirtual: true,
            localizations: [
                {
                    description: 'Sanal kart',
                    languageCode: 'tr',
                    name: 'Bishy Sanal',
                },
            ],
            productCode: 'BISHY-002',
        })
    })

    it('lists the organizations and their categories', async () => {
        app.mock.state.signedIn = true
        app.open('/organizations')
        expect(await screen.findByText('Kahve Dünyası')).toBeTruthy()
        expect((await axe(document.body)).violations).toEqual([])
        app.open('/organization-categories')
        expect(await screen.findByText('Yeme içme')).toBeTruthy()
    })
})
