import { customerProfile } from '@bishy/mocks'
import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'

import { API_URL, useMockedApp } from '@/testing'

describe('friends', () => {
    const app = useMockedApp()

    it('lists friends and has no axe violations', async () => {
        app.mock.state.signedIn = true
        app.open('/friends')

        expect(await screen.findByText('Mehmet Kaya')).toBeTruthy()
        expect((await axe(document.body)).violations).toEqual([])
    })

    it('deletes a friend only after the confirmation', async () => {
        let deleted = ''
        app.server.use(
            http.delete(`${API_URL}/Customer/Friends/:id`, ({ params }) => {
                deleted = String(params.id)
                return HttpResponse.json({})
            })
        )
        app.mock.state.signedIn = true
        app.open('/friends')
        await userEvent.click(
            await screen.findByRole('button', { name: 'Mehmet Kaya Sil' })
        )
        expect(deleted).toBe('')
        const dialog = await screen.findByRole('alertdialog')
        await userEvent.click(
            within(dialog).getByRole('button', { name: 'Sil' })
        )

        expect(await screen.findByText('Arkadaş silindi.')).toBeTruthy()
        expect(deleted).toBe('f2000000-0000-4000-8000-000000000001')
    })

    it('adds a friend by account code', async () => {
        let body: unknown
        app.server.use(
            http.post(`${API_URL}/Customer/Friends`, async ({ request }) => {
                body = await request.json()
                return HttpResponse.json('f2000000-0000-4000-8000-000000000002')
            })
        )
        app.mock.state.signedIn = true
        app.open('/friends/new')
        await screen.findByLabelText('Bishy ID')
        expect((await axe(document.body)).violations).toEqual([])
        await userEvent.type(screen.getByLabelText('Bishy ID'), '12345')
        await userEvent.click(
            screen.getByRole('button', { name: 'Arkadaş ekle' })
        )
        expect(
            await screen.findByText('Bishy ID 10 haneli bir sayı olmalı.')
        ).toBeTruthy()
        expect(body).toBeUndefined()

        await userEvent.type(screen.getByLabelText('Bishy ID'), '67890')
        await userEvent.click(
            screen.getByRole('button', { name: 'Arkadaş ekle' })
        )

        expect(
            await screen.findByText('Arkadaş başarıyla eklendi.')
        ).toBeTruthy()
        expect(body).toEqual({ accountCode: '1234567890' })
    })

    it('shows the invitation link of the signed-in user', async () => {
        app.mock.state.signedIn = true
        app.open('/friends/invite')

        expect(
            await screen.findByRole('img', { name: 'Davet bağlantısı QR kodu' })
        ).toBeTruthy()
        expect(
            screen.getByText(/app\.bishy\.com\.tr\/invitation\//)
        ).toBeTruthy()
        expect((await axe(document.body)).violations).toEqual([])
    })

    it('shows the transfer QR code', async () => {
        app.mock.state.signedIn = true
        app.open('/friends/qr')

        expect(
            await screen.findByText(/app\.bishy\.com\.tr\/transfer\//)
        ).toBeTruthy()
        expect((await axe(document.body)).violations).toEqual([])
    })

    it.each(['/friends/invite', '/friends/qr'])(
        'explains that the account code is missing on %s instead of drawing a QR',
        async path => {
            app.server.use(
                http.get(`${API_URL}/Customer/Users/Profile`, () =>
                    HttpResponse.json({ ...customerProfile, accountCode: null })
                )
            )
            app.mock.state.signedIn = true
            app.open(path)

            expect(
                await screen.findByText('Hesap kodun henüz oluşturulmadı')
            ).toBeTruthy()
            expect(
                within(screen.getByRole('main')).queryByRole('img')
            ).toBeNull()
            expect(screen.queryByText(/null/)).toBeNull()
            expect((await axe(document.body)).violations).toEqual([])
        }
    )

    it('opens the send flow with the account code of a transfer link', async () => {
        app.mock.state.signedIn = true
        app.open('/transfer/1234567890')

        const field = await screen.findByRole('textbox', { name: 'Hesap kodu' })
        expect((field as HTMLInputElement).value).toBe('1234567890')
    })
})
