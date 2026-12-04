import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'

import { API_URL, useMockedApp } from '@/testing'

describe('employees', () => {
    const app = useMockedApp()

    it('lists the employees and has no axe violations', async () => {
        app.mock.state.signedIn = true
        app.open('/employees')
        expect(await screen.findByText('Ali Sezer')).toBeTruthy()
        expect((await axe(document.body)).violations).toEqual([])
    })

    it('creates an employee with a role and a password', async () => {
        let body: unknown
        app.server.use(
            http.post(`${API_URL}/Employee/Employees`, async ({ request }) => {
                body = await request.json()
                return HttpResponse.json('e2000000-0000-4000-8000-000000000099')
            })
        )
        app.mock.state.signedIn = true
        app.open('/employees/create')

        await userEvent.type(
            await screen.findByLabelText('Kullanıcı kimliği'),
            'd2000000-0000-4000-8000-000000000002'
        )
        await userEvent.click(screen.getByRole('combobox', { name: /Rol/ }))
        await userEvent.click(
            await screen.findByRole('option', { name: 'Yönetici' })
        )
        await userEvent.type(screen.getByLabelText('Şifre'), 'dummy-value-1')
        await userEvent.click(screen.getByRole('button', { name: 'Kaydet' }))

        expect(
            await screen.findByRole('heading', { name: 'Çalışanlar' })
        ).toBeTruthy()
        expect(body).toEqual({
            password: 'dummy-value-1',
            roleId: 'a0000000-0000-4000-8000-000000000002',
            userId: 'd2000000-0000-4000-8000-000000000002',
        })
    })

    it('does not send an empty password when editing', async () => {
        let body: unknown
        app.server.use(
            http.put(
                `${API_URL}/Employee/Employees/:id`,
                async ({ request }) => {
                    body = await request.json()
                    return new HttpResponse(null, { status: 204 })
                }
            )
        )
        app.mock.state.signedIn = true
        app.open('/employees/edit/e2000000-0000-4000-8000-000000000001')
        await screen.findByRole('combobox', { name: /Rol/ })
        await userEvent.click(screen.getByRole('button', { name: 'Kaydet' }))

        expect(await screen.findByText('Çalışan detayı')).toBeTruthy()
        expect(body).toEqual({
            roleId: 'a0000000-0000-4000-8000-000000000001',
            status: 0,
        })
    })
})
