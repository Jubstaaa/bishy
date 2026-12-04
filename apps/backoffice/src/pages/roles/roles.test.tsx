import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'

import { API_URL, useMockedApp } from '@/testing'

describe('roles', () => {
    const app = useMockedApp()

    it('lists the roles and has no axe violations', async () => {
        app.mock.state.signedIn = true
        app.open('/roles')
        expect(await screen.findByText('Destek')).toBeTruthy()
        expect((await axe(document.body)).violations).toEqual([])
    })

    it('shows the names of the granted permissions', async () => {
        app.mock.state.signedIn = true
        app.open('/roles/show/a0000000-0000-4000-8000-000000000001')

        expect(
            await screen.findByText(
                'Müşterileri listele, Geri bildirimleri listele'
            )
        ).toBeTruthy()
    })

    it('creates a role with the checked permissions', async () => {
        let body: unknown
        app.server.use(
            http.post(`${API_URL}/Employee/Roles`, async ({ request }) => {
                body = await request.json()
                return HttpResponse.json('a0000000-0000-4000-8000-000000000099')
            })
        )
        app.mock.state.signedIn = true
        app.open('/roles/create')

        await userEvent.type(await screen.findByLabelText('Anahtar'), 'finance')
        await userEvent.type(screen.getByLabelText('Ad'), 'Finans')
        await userEvent.type(screen.getByLabelText('Açıklama'), 'Finans ekibi')
        await userEvent.click(
            await screen.findByRole('checkbox', { name: 'Müşteri düzenle' })
        )
        await userEvent.click(screen.getByRole('button', { name: 'Kaydet' }))

        expect(
            await screen.findByRole('heading', { name: 'Roller' })
        ).toBeTruthy()
        expect(body).toMatchObject({
            key: 'finance',
            localizations: [
                {
                    description: 'Finans ekibi',
                    languageCode: 'tr',
                    name: 'Finans',
                },
            ],
            permissions: ['ab000000-0000-4000-8000-000000000002'],
            userType: 1,
        })
    })

    it('deletes a role after the confirmation', async () => {
        app.mock.state.signedIn = true
        app.open('/roles/show/a0000000-0000-4000-8000-000000000002')
        await userEvent.click(
            await screen.findByRole('button', { name: 'Sil' })
        )
        const dialog = await screen.findByRole('alertdialog')
        await userEvent.click(
            within(dialog).getByRole('button', { name: 'Sil' })
        )

        expect(await screen.findByText('Destek')).toBeTruthy()
        expect(app.mock.state.roles).toHaveLength(1)
    })
})
