import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'

import { API_URL, useMockedApp } from '@/testing'

const SHOW = '/customers/show/c0000000-0000-4000-8000-000000000000'
const USER_ID = 'd0000000-0000-4000-8000-000000000000'

function capture(route: string) {
    const bodies: unknown[] = []
    return {
        bodies,
        handler: http.post(`${API_URL}${route}`, async ({ request }) => {
            bodies.push(await request.json())
            return HttpResponse.json(crypto.randomUUID())
        }),
    }
}

describe('send an SMS', () => {
    const app = useMockedApp()

    it('sends a template with its parameters after the confirmation', async () => {
        const sent = capture('/Employee/Sms')
        app.server.use(sent.handler)
        app.mock.state.signedIn = true
        app.open(`${SHOW}/sms/create`)

        await userEvent.click(
            await screen.findByRole('combobox', { name: 'Şablon' })
        )
        await userEvent.click(
            await screen.findByRole('option', {
                name: 'Merhaba {name}, kodun {code}.',
            })
        )
        await userEvent.type(await screen.findByLabelText('Ad'), 'Mehmet')
        expect((await axe(document.body)).violations).toEqual([])
        await userEvent.click(screen.getByRole('button', { name: 'Kaydet' }))
        const dialog = await screen.findByRole('alertdialog', {
            name: 'SMS gönderilsin mi?',
        })
        expect(sent.bodies).toHaveLength(0)
        await userEvent.click(
            within(dialog).getByRole('button', { name: 'SMS gönder' })
        )

        await screen.findByText('Hesabınıza giriş yapıldı.')
        expect(sent.bodies).toEqual([
            {
                parameters: [{ tag: '{name}', value: 'Mehmet' }],
                templateId: 'a7000000-0000-4000-8000-000000000001',
                userId: USER_ID,
                userType: 0,
            },
        ])
    })

    it('sends a manual text', async () => {
        const sent = capture('/Employee/Sms')
        app.server.use(sent.handler)
        app.mock.state.signedIn = true
        app.open(`${SHOW}/sms/create`)

        await userEvent.click(
            await screen.findByRole('tab', { name: 'Elle yaz' })
        )
        await userEvent.type(screen.getByLabelText('İçerik'), 'Merhaba')
        await userEvent.click(screen.getByRole('button', { name: 'Kaydet' }))
        await userEvent.click(
            await screen.findByRole('button', { name: 'SMS gönder' })
        )

        await screen.findByText('Hesabınıza giriş yapıldı.')
        expect(sent.bodies).toEqual([
            {
                content: 'Merhaba',
                parameters: [],
                userId: USER_ID,
                userType: 0,
            },
        ])
    })

    it('asks for the missing fields instead of sending', async () => {
        const sent = capture('/Employee/Sms')
        app.server.use(sent.handler)
        app.mock.state.signedIn = true
        app.open(`${SHOW}/sms/create`)

        await userEvent.click(
            await screen.findByRole('button', { name: 'Kaydet' })
        )
        await userEvent.click(
            await screen.findByRole('button', { name: 'SMS gönder' })
        )

        expect(await screen.findByText('Bu alan zorunludur.')).toBeTruthy()
        expect(sent.bodies).toHaveLength(0)
    })
})

describe('send a notification', () => {
    const app = useMockedApp()

    it('sends a template with its parameters after the confirmation', async () => {
        const sent = capture('/Employee/Notifications')
        app.server.use(sent.handler)
        app.mock.state.signedIn = true
        app.open(`${SHOW}/notifications/create`)

        await userEvent.click(
            await screen.findByRole('combobox', { name: 'Şablon' })
        )
        await userEvent.click(
            await screen.findByRole('option', { name: 'Cashback bildirimi' })
        )
        await userEvent.type(await screen.findByLabelText('Tutar'), '25')
        await userEvent.click(screen.getByRole('button', { name: 'Kaydet' }))
        const dialog = await screen.findByRole('alertdialog', {
            name: 'Bildirim gönderilsin mi?',
        })
        expect(sent.bodies).toHaveLength(0)
        await userEvent.click(
            within(dialog).getByRole('button', { name: 'Bildirimi gönder' })
        )

        await screen.findByText('Yeni kampanya seni bekliyor.')
        expect(sent.bodies).toMatchObject([
            {
                parameters: [{ tag: '{amount}', value: '25' }],
                templateId: 'a8000000-0000-4000-8000-000000000001',
                userId: USER_ID,
            },
        ])
    })

    it('has no axe violations in the manual tab', async () => {
        app.mock.state.signedIn = true
        app.open(`${SHOW}/notifications/create`)

        await userEvent.click(
            await screen.findByRole('tab', { name: 'Elle yaz' })
        )

        expect(await screen.findByLabelText('Başlık')).toBeTruthy()
        expect((await axe(document.body)).violations).toEqual([])
    })
})
