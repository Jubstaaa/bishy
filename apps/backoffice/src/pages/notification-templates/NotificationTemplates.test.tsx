import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'

import { API_URL, useMockedApp } from '@/testing'

describe('notification templates', () => {
    const app = useMockedApp()

    it('lists the templates and has no axe violations', async () => {
        app.mock.state.signedIn = true
        app.open('/notification-templates')
        expect(await screen.findByText('Para yatırıldı')).toBeTruthy()
        expect(screen.getByRole('gridcell', { name: 'İşlem' })).toBeTruthy()
        expect((await axe(document.body)).violations).toEqual([])
    })

    it('creates a template with a config and a Turkish text', async () => {
        let body: unknown
        app.server.use(
            http.post(
                `${API_URL}/Employee/NotificationTemplates`,
                async ({ request }) => {
                    body = await request.json()
                    return HttpResponse.json(
                        'f4000000-0000-4000-8000-000000000099'
                    )
                }
            )
        )
        app.mock.state.signedIn = true
        app.open('/notification-templates/create')

        await userEvent.click(
            await screen.findByRole('combobox', { name: 'Şablon ayarı' })
        )
        await userEvent.click(
            await screen.findByRole('option', { name: 'İşlem bildirimleri' })
        )
        await userEvent.type(screen.getByLabelText('Başlık'), 'Hoş geldin')
        await userEvent.type(screen.getByLabelText('İçerik'), 'Merhaba!')
        await userEvent.click(screen.getByRole('button', { name: 'Kaydet' }))

        expect(
            await screen.findByRole('heading', { name: 'Bildirim şablonları' })
        ).toBeTruthy()
        expect(body).toMatchObject({
            localizations: [
                {
                    content: 'Merhaba!',
                    languageCode: 'tr',
                    title: 'Hoş geldin',
                },
            ],
            notificationTemplateConfigId:
                'f3000000-0000-4000-8000-000000000001',
            platformType: 0,
            type: 0,
            userType: 0,
        })
    })
})
