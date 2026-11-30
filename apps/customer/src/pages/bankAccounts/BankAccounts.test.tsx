import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import { useMockedApp } from '@/testing'

describe('bank accounts', () => {
    const app = useMockedApp()

    it('adds an account and lists it', async () => {
        app.mock.state.signedIn = true
        app.open('/bank-accounts/new')
        await userEvent.type(
            await screen.findByLabelText('Hesap adı'),
            'Tasarruf'
        )
        await userEvent.type(
            screen.getByLabelText('IBAN'),
            'tr33 0006 1005 1978 6457 8413 26'
        )
        await userEvent.click(screen.getByRole('button', { name: 'Kaydet' }))

        expect(await screen.findByText('Tasarruf')).toBeTruthy()
        expect(window.location.pathname).toBe('/bank-accounts')
        expect(app.mock.state.customerBankAccounts.at(-1)?.iban).toBe(
            'TR330006100519786457841326'
        )
    })

    it('shows an error for an invalid IBAN and sends nothing', async () => {
        app.mock.state.signedIn = true
        app.open('/bank-accounts/new')
        await userEvent.type(
            await screen.findByLabelText('Hesap adı'),
            'Tasarruf'
        )
        await userEvent.type(screen.getByLabelText('IBAN'), 'TR00')
        await userEvent.click(screen.getByRole('button', { name: 'Kaydet' }))

        expect(
            await screen.findByText(/IBAN/, {
                selector: '[data-slot="field-error"]',
            })
        ).toBeTruthy()
        expect(app.mock.state.customerBankAccounts).toHaveLength(1)
    })

    it('renames an account', async () => {
        app.mock.state.signedIn = true
        app.open('/bank-accounts')
        await userEvent.click(
            await screen.findByRole('link', { name: /Elif Yılmaz/ })
        )
        const name = await screen.findByLabelText('Hesap adı')
        await userEvent.clear(name)
        await userEvent.type(name, 'Ana hesap')
        await userEvent.click(screen.getByRole('button', { name: 'Kaydet' }))

        expect(await screen.findByText('Ana hesap')).toBeTruthy()
    })

    it('deletes an account only after confirming', async () => {
        app.mock.state.signedIn = true
        app.open('/bank-accounts/ba000000-0000-4000-8000-000000000001')
        await userEvent.click(
            await screen.findByRole('button', { name: 'Hesabı sil' })
        )
        expect(app.mock.state.customerBankAccounts).toHaveLength(1)
        await userEvent.click(
            within(await screen.findByRole('alertdialog')).getByRole('button', {
                name: 'Hesabı sil',
            })
        )

        await waitFor(() => {
            expect(app.mock.state.customerBankAccounts).toHaveLength(0)
        })
        expect(await screen.findByText('Henüz banka hesabın yok')).toBeTruthy()
    })

    it('says so when the account does not exist', async () => {
        app.mock.state.signedIn = true
        app.open('/bank-accounts/ba000000-0000-4000-8000-0000000000ff')

        expect(await screen.findByRole('alert')).toBeTruthy()
    })
})
