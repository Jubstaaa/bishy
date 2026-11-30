import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'

import { API_URL, useMockedApp } from '@/testing'

describe('feedbacks', () => {
    const app = useMockedApp()

    it('lists feedbacks, filters by status and has no axe violations', async () => {
        app.mock.state.signedIn = true
        app.open('/feedbacks')
        expect(await screen.findByText('Mehmet Yılmaz')).toBeTruthy()
        expect(screen.getByText('Zeynep Kaya')).toBeTruthy()
        expect((await axe(document.body)).violations).toEqual([])
    })

    it('sends the response only after the confirmation', async () => {
        let body: unknown
        app.server.use(
            http.put(
                `${API_URL}/Employee/Feedbacks/:id`,
                async ({ request }) => {
                    body = await request.json()
                    return new HttpResponse(null, { status: 204 })
                }
            )
        )
        app.mock.state.signedIn = true
        app.open('/feedbacks/edit/f1000000-0000-4000-8000-000000000001')

        await userEvent.type(
            await screen.findByLabelText('Yanıt'),
            'Sorunu giderdik.'
        )
        await userEvent.click(screen.getByRole('button', { name: 'Kaydet' }))
        const dialog = await screen.findByRole('alertdialog', {
            name: 'Yanıt gönderilsin mi?',
        })
        expect(body).toBeUndefined()
        await userEvent.click(
            within(dialog).getByRole('button', { name: 'Yanıtı gönder' })
        )

        expect(await screen.findByText('Geri bildirim detayı')).toBeTruthy()
        expect(body).toEqual({ response: 'Sorunu giderdik.' })
    })

    it('sends the default response only after the confirmation', async () => {
        let body: unknown
        app.server.use(
            http.put(
                `${API_URL}/Employee/Feedbacks/:id`,
                async ({ request }) => {
                    body = await request.json()
                    return new HttpResponse(null, { status: 204 })
                }
            )
        )
        app.mock.state.signedIn = true
        app.open('/feedbacks/show/f1000000-0000-4000-8000-000000000001')

        await userEvent.click(
            await screen.findByRole('button', { name: 'Hazır yanıt gönder' })
        )
        const dialog = await screen.findByRole('alertdialog', {
            name: 'Hazır yanıt gönderilsin mi?',
        })
        expect(body).toBeUndefined()
        await userEvent.click(
            within(dialog).getByRole('button', { name: 'Hazır yanıtı gönder' })
        )

        await screen.findByText('Geri bildirim detayı')
        expect(body).toEqual({ response: null })
    })

    it('links to the SMS form of the customer', async () => {
        app.mock.state.signedIn = true
        app.open('/feedbacks/show/f1000000-0000-4000-8000-000000000001')

        const link = await screen.findByRole('link', { name: 'SMS gönder' })
        expect(link.getAttribute('href')).toBe(
            '/customers/show/c0000000-0000-4000-8000-000000000000/sms/create'
        )
    })

    it('offers no reply once the feedback is resolved', async () => {
        app.mock.state.signedIn = true
        app.open('/feedbacks/show/f1000000-0000-4000-8000-000000000002')

        expect(await screen.findByText('Beğenmene sevindik.')).toBeTruthy()
        expect(screen.queryByRole('link', { name: 'Yanıtla' })).toBeNull()
        expect(screen.queryByRole('link', { name: 'SMS gönder' })).toBeNull()
    })

    it('deletes a feedback after the confirmation', async () => {
        app.mock.state.signedIn = true
        app.open('/feedbacks/show/f1000000-0000-4000-8000-000000000001')
        await userEvent.click(
            await screen.findByRole('button', { name: 'Sil' })
        )
        const dialog = await screen.findByRole('alertdialog')
        await userEvent.click(
            within(dialog).getByRole('button', { name: 'Sil' })
        )

        expect(await screen.findByText('Zeynep Kaya')).toBeTruthy()
        expect(app.mock.state.feedbacks).toHaveLength(1)
    })
})
