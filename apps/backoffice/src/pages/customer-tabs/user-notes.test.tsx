import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { describe, expect, it } from 'vitest'

import { API_URL, useMockedApp } from '@/testing'

const SHOW = '/customers/show/c0000000-0000-4000-8000-000000000000'

describe('user notes', () => {
    const app = useMockedApp()

    it('adds a note and returns to the list', async () => {
        const bodies: unknown[] = []
        app.server.use(
            http.post(`${API_URL}/Employee/UserNotes`, async ({ request }) => {
                bodies.push(await request.json())
                return HttpResponse.json(crypto.randomUUID())
            })
        )
        app.mock.state.signedIn = true
        app.open(`${SHOW}/notes/create`)

        await userEvent.type(await screen.findByLabelText('Not'), 'Arandı')
        await userEvent.click(screen.getByRole('button', { name: 'Kaydet' }))

        expect(
            await screen.findByText('Müşteri kart limitini sordu.')
        ).toBeTruthy()
        expect(bodies).toEqual([
            {
                content: 'Arandı',
                type: 0,
                userId: 'd0000000-0000-4000-8000-000000000000',
            },
        ])
    })

    it('deletes a note only after the confirmation', async () => {
        let deleted: null | string = null
        app.server.use(
            http.delete(`${API_URL}/Employee/UserNotes/:id`, ({ params }) => {
                deleted = String(params.id)
                return new HttpResponse(null, { status: 204 })
            })
        )
        app.mock.state.signedIn = true
        app.open(`${SHOW}/notes`)

        await userEvent.click(
            await screen.findByRole('button', { name: 'Sil' })
        )
        const dialog = await screen.findByRole('alertdialog', {
            name: 'Not silinsin mi?',
        })
        expect(deleted).toBeNull()
        await userEvent.click(
            within(dialog).getByRole('button', { name: 'Sil' })
        )

        await screen.findByText('Müşteri kart limitini sordu.')
        expect(deleted).toBe('e4000000-0000-4000-8000-000000000001')
    })
})
