import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'

import { API_URL, useMockedApp } from '@/testing'

describe('faqs', () => {
    const app = useMockedApp()

    it('lists the default language text and has no axe violations', async () => {
        app.mock.state.signedIn = true
        app.open('/faqs')
        expect(await screen.findByText('Nasıl hesap açarım?')).toBeTruthy()
        expect((await axe(document.body)).violations).toEqual([])
    })

    it('has no axe violations on the create form with its errors shown', async () => {
        app.mock.state.signedIn = true
        app.open('/faqs/create')
        await screen.findByLabelText('Soru')
        await userEvent.click(screen.getByRole('button', { name: 'Kaydet' }))
        await waitFor(() => {
            expect(
                document.querySelectorAll('[aria-invalid="true"]').length
            ).toBeGreaterThan(0)
        })
        expect((await axe(document.body)).violations).toEqual([])
    })

    it('creates a faq with a Turkish and an English text', async () => {
        let body: unknown
        app.server.use(
            http.post(`${API_URL}/Employee/Faqs`, async ({ request }) => {
                body = await request.json()
                return HttpResponse.json('fa000000-0000-4000-8000-000000000099')
            })
        )
        app.mock.state.signedIn = true
        app.open('/faqs/create')

        await userEvent.type(
            await screen.findByLabelText('Soru'),
            'Kart nasıl gelir?'
        )
        await userEvent.type(screen.getByLabelText('Cevap'), 'Kargoyla.')
        await userEvent.click(
            screen.getByRole('button', { name: 'İngilizce içerik ekle' })
        )
        const english = within(screen.getByRole('group', { name: 'İngilizce' }))
        await userEvent.type(
            english.getByLabelText('Soru'),
            'How does the card arrive?'
        )
        await userEvent.type(english.getByLabelText('Cevap'), 'By post.')
        await userEvent.click(screen.getByRole('button', { name: 'Kaydet' }))

        expect(
            await screen.findByRole('heading', { name: 'Sık sorulan sorular' })
        ).toBeTruthy()
        expect(body).toMatchObject({
            localizations: [
                {
                    answer: 'Kargoyla.',
                    languageCode: 'tr',
                    question: 'Kart nasıl gelir?',
                },
                {
                    answer: 'By post.',
                    languageCode: 'en',
                    question: 'How does the card arrive?',
                },
            ],
            platformType: 0,
            userType: 0,
        })
    })

    it('keeps the ids of the existing texts when editing', async () => {
        let body: undefined | { localizations: { id?: string }[] }
        app.server.use(
            http.put(`${API_URL}/Employee/Faqs/:id`, async ({ request }) => {
                body = (await request.json()) as typeof body
                return new HttpResponse(null, { status: 204 })
            })
        )
        app.mock.state.signedIn = true
        app.open('/faqs/edit/fa000000-0000-4000-8000-000000000001')
        await screen.findAllByLabelText('Soru')
        await userEvent.click(screen.getByRole('button', { name: 'Kaydet' }))

        expect(await screen.findByText('Sık sorulan soru detayı')).toBeTruthy()
        expect(body?.localizations.map(item => item.id)).toEqual([
            'fa100000-0000-4000-8000-000000000001',
            'fa100000-0000-4000-8000-000000000002',
        ])
    })

    it('lets the English text go but never the Turkish one', async () => {
        app.mock.state.signedIn = true
        app.open('/faqs/create')
        await userEvent.click(
            await screen.findByRole('button', { name: 'İngilizce içerik ekle' })
        )

        expect(
            screen.getByRole('button', { name: 'İngilizce içeriği kaldır' })
        ).toBeTruthy()
        expect(
            screen.queryByRole('button', { name: 'Türkçe içeriği kaldır' })
        ).toBeNull()
    })
})
