import { INCOMING_REQUEST_ID, TRANSFER_PHONE } from '@bishy/mocks'
import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'

import { API_URL, useMockedApp } from '@/testing'

describe('money requests', () => {
    const app = useMockedApp()

    it('lists incoming and sent requests', async () => {
        app.mock.state.signedIn = true
        app.open('/requests')

        expect(await screen.findByText('Mehmet Kaya')).toBeTruthy()
        expect(await screen.findByText('Ayşe Demir')).toBeTruthy()
        expect((await axe(document.body)).violations).toEqual([])
    })

    it('denies an incoming request after a confirmation', async () => {
        let denied: unknown
        app.server.use(
            http.put(
                `${API_URL}/Customer/TransferRequests/Deny/${INCOMING_REQUEST_ID}`,
                async ({ request }) => {
                    denied = await request.json()
                    return HttpResponse.json({})
                }
            )
        )
        app.mock.state.signedIn = true
        app.open('/requests')
        await userEvent.click(
            await screen.findByRole('button', { name: 'Reddet' })
        )
        expect(denied).toBeUndefined()
        const dialog = within(await screen.findByRole('alertdialog'))
        await userEvent.click(dialog.getByRole('button', { name: 'Reddet' }))

        expect(await screen.findByText('İstek reddedildi.')).toBeTruthy()
        expect(denied).toEqual({ canResendRequest: true })
    })

    it('cancels a sent request', async () => {
        app.mock.state.signedIn = true
        app.open('/requests')
        await userEvent.click(
            await screen.findByRole('button', { name: 'İptal et' })
        )

        expect(await screen.findByText('İstek iptal edildi.')).toBeTruthy()
    })

    it('pays an incoming request after reviewing the amount and the fee', async () => {
        app.mock.state.signedIn = true
        app.open(`/requests/${INCOMING_REQUEST_ID}/approve`)
        await userEvent.click(
            await screen.findByRole('button', { name: 'Devam' })
        )

        expect(await screen.findByText('₺250,00')).toBeTruthy()
        expect(screen.getByText('₺2,50')).toBeTruthy()
        expect(screen.getByText('₺252,50')).toBeTruthy()
        await userEvent.click(
            screen.getByRole('button', { name: 'Onayla ve öde' })
        )

        expect(await screen.findByText('İsteği ödedin.')).toBeTruthy()
    })

    it('sends a money request through the same steps', async () => {
        app.mock.state.signedIn = true
        app.open('/requests/new')
        await userEvent.type(
            await screen.findByLabelText('Telefon numarası'),
            TRANSFER_PHONE
        )
        await userEvent.click(screen.getByRole('button', { name: 'Devam' }))
        await userEvent.type(await screen.findByLabelText('Tutar'), '75')
        await userEvent.click(screen.getByRole('button', { name: 'Devam' }))
        await screen.findByText('Toplam')
        await userEvent.click(
            screen.getByRole('button', { name: 'İsteği gönder' })
        )

        expect(await screen.findByText('İsteğin gönderildi.')).toBeTruthy()
    })
})
