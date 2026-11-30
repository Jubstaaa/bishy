import { INCOMING_REQUEST_ID } from '@bishy/mocks'
import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'

import { API_URL, useMockedApp } from '@/testing'

describe('request detail', () => {
    const app = useMockedApp()

    it('shows the request by id', async () => {
        app.mock.state.signedIn = true
        app.open(`/requests/${INCOMING_REQUEST_ID}`)

        expect(await screen.findByText('Mehmet Kaya')).toBeTruthy()
        expect(screen.getByRole('link', { name: 'Öde' })).toBeTruthy()
        expect((await axe(document.body)).violations).toEqual([])
    })

    it('blocks the sender when the switch is on', async () => {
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
        app.open(`/requests/${INCOMING_REQUEST_ID}`)
        await userEvent.click(
            await screen.findByRole('button', { name: 'Reddet' })
        )
        const dialog = within(await screen.findByRole('alertdialog'))
        await userEvent.click(
            dialog.getByRole('switch', {
                name: 'Bu kişinin istek atmasını engelle',
            })
        )
        await userEvent.click(dialog.getByRole('button', { name: 'Reddet' }))

        expect(await screen.findByText('İstek reddedildi.')).toBeTruthy()
        expect(denied).toEqual({ canResendRequest: false })
    })
})
