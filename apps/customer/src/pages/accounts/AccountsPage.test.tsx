import { customerAccounts } from '@bishy/mocks'
import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'

import { API_URL, useMockedApp } from '@/testing'

describe('accounts', () => {
    const app = useMockedApp()

    it('creates an account after the agreement dialog', async () => {
        app.mock.state.signedIn = true
        app.open('/accounts')
        await userEvent.click(
            await screen.findByRole('button', { name: 'Hesap oluştur' })
        )
        const dialog = await screen.findByRole('alertdialog')
        expect(dialog.textContent).toContain('hesap sözleşmesini')
        await userEvent.click(
            within(dialog).getByRole('button', { name: 'Hesap oluştur' })
        )

        expect(await screen.findByText('Hesabın oluşturuldu.')).toBeTruthy()
        expect((await axe(document.body)).violations).toEqual([])
    })

    it('asks to be notified for an account that cannot be created yet', async () => {
        app.server.use(
            http.get(`${API_URL}/Customer/Accounts`, () =>
                HttpResponse.json(
                    customerAccounts.map(account => ({
                        ...account,
                        canCreate: false,
                    }))
                )
            )
        )
        app.mock.state.signedIn = true
        app.open('/accounts')
        await userEvent.click(
            await screen.findByRole('button', { name: 'Gelince haber ver' })
        )

        expect(
            await screen.findByText('Bildirim talebin başarıyla alındı.')
        ).toBeTruthy()
    })
})
