import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'

import { API_URL, useMockedApp } from '@/testing'

describe('call requests', () => {
    const app = useMockedApp()

    it('lists the requests and has no axe violations', async () => {
        app.mock.state.signedIn = true
        app.open('/call-requests')
        expect(await screen.findByText('Can Aydın')).toBeTruthy()
        expect((await axe(document.body)).violations).toEqual([])
    })

    it('updates the status and the call count', async () => {
        let body: unknown
        app.server.use(
            http.put(
                `${API_URL}/Employee/CallRequests/:id`,
                async ({ request }) => {
                    body = await request.json()
                    return new HttpResponse(null, { status: 204 })
                }
            )
        )
        app.mock.state.signedIn = true
        app.open('/call-requests/edit/a1000000-0000-4000-8000-000000000001')

        const count = await screen.findByLabelText('Arama sayısı')
        await userEvent.clear(count)
        await userEvent.type(count, '1')
        await userEvent.click(screen.getByRole('combobox', { name: /Durum/ }))
        await userEvent.click(
            await screen.findByRole('option', { name: 'Cevapsız' })
        )
        await userEvent.click(screen.getByRole('button', { name: 'Kaydet' }))

        expect(await screen.findByText('Arama talebi detayı')).toBeTruthy()
        expect(body).toEqual({ callCount: 1, callRequestStatus: 1 })
    })
})
