import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { describe, expect, it, vi } from 'vitest'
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

    it('downloads the list as UnCompletedCustomer.xlsx with the filters', async () => {
        const queries: URLSearchParams[] = []
        app.server.use(
            http.get(
                `${API_URL}/Employee/Customers/UnCompleted/Download`,
                ({ request }) => {
                    queries.push(new URL(request.url).searchParams)
                    return new HttpResponse(new Blob(['x']), {
                        headers: { 'Content-Type': 'application/octet-stream' },
                    })
                }
            )
        )
        const names: string[] = []
        vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(
            function click(this: HTMLAnchorElement) {
                names.push(this.download)
            }
        )
        app.mock.state.signedIn = true
        app.open('/uncompleted-customers')
        await screen.findByText('Kerem Tan')

        await userEvent.click(
            screen.getByRole('button', { name: 'Excel indir' })
        )

        await waitFor(() => {
            expect(names).toEqual(['UnCompletedCustomer.xlsx'])
        })
        expect(queries[0]?.has('PageIndex')).toBe(false)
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
