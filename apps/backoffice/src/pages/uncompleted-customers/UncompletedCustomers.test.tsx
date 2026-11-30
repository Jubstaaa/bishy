import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'

import { API_URL, useMockedApp } from '@/testing'

const USER_ID = 'd9000000-0000-4000-8000-000000000001'

describe('uncompleted customers', () => {
    const app = useMockedApp()

    it('lists them and has no axe violations', async () => {
        app.mock.state.signedIn = true
        app.open('/uncompleted-customers')

        expect(await screen.findByText('Kerem Tan')).toBeTruthy()
        expect((await axe(document.body)).violations).toEqual([])
    })

    it('opens the detail with the identity block and the notes', async () => {
        app.mock.state.signedIn = true
        app.open('/uncompleted-customers')

        await userEvent.click(await screen.findByText('Kerem Tan'))

        expect(await screen.findByText('Tamamlanmamış müşteri')).toBeTruthy()
        expect(await screen.findByText('Kızılay')).toBeTruthy()
        expect(
            await screen.findByText('Müşteri kart limitini sordu.')
        ).toBeTruthy()
    })

    it('adds a note for the user', async () => {
        const bodies: unknown[] = []
        app.server.use(
            http.post(`${API_URL}/Employee/UserNotes`, async ({ request }) => {
                bodies.push(await request.json())
                return HttpResponse.json(crypto.randomUUID())
            })
        )
        app.mock.state.signedIn = true
        app.open(`/uncompleted-customers/show/${USER_ID}/notes/create`)

        await userEvent.type(
            await screen.findByLabelText('Not'),
            'Takip edilecek'
        )
        await userEvent.click(screen.getByRole('button', { name: 'Kaydet' }))

        expect(await screen.findByText('Tamamlanmamış müşteri')).toBeTruthy()
        expect(bodies).toEqual([
            { content: 'Takip edilecek', type: 0, userId: USER_ID },
        ])
    })
})
