import { customers } from '@bishy/mocks'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { describe, expect, it } from 'vitest'

import { API_URL, useMockedApp } from '@/testing'

const [customer] = customers

describe('customer edit', () => {
    const app = useMockedApp()

    it('saves the whole record and keeps the customer permissions', async () => {
        let body: unknown
        app.server.use(
            http.put(
                `${API_URL}/Employee/Customers/:id`,
                async ({ request }) => {
                    body = await request.json()
                    return new HttpResponse(null, { status: 204 })
                }
            )
        )
        app.mock.state.signedIn = true
        app.open(`/customers/edit/${customer?.id ?? ''}`)

        const name = await screen.findByLabelText('Ad')
        await userEvent.clear(name)
        await userEvent.type(name, 'Mehmet Ali')
        await userEvent.click(screen.getByRole('switch'))
        await userEvent.click(screen.getByRole('button', { name: 'Kaydet' }))

        expect(await screen.findByText('Müşteri detayı')).toBeTruthy()
        expect(body).toEqual({
            dialCode: '+90',
            email: customer?.email,
            isBlocked: true,
            name: 'Mehmet Ali',
            permissions: [
                '23a0092e-4aaa-425b-9217-ea5067eb434f',
                'ead7948d-972e-4327-bca7-844195c50d7d',
            ],
            phone: customer?.phone,
            surname: customer?.surname,
        })
    })

    it('shows the error message of the API', async () => {
        app.server.use(
            http.put(`${API_URL}/Employee/Customers/:id`, () =>
                HttpResponse.json(
                    { error: 'Bu e-posta başka bir hesapta kayıtlı.' },
                    { status: 422 }
                )
            )
        )
        app.mock.state.signedIn = true
        app.open(`/customers/edit/${customer?.id ?? ''}`)

        await screen.findByLabelText('Ad')
        await userEvent.click(screen.getByRole('button', { name: 'Kaydet' }))

        expect(
            await screen.findByText('Bu e-posta başka bir hesapta kayıtlı.')
        ).toBeTruthy()
    })
})
