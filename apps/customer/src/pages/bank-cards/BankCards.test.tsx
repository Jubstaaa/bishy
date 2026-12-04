import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import { useMockedApp } from '@/testing'

const PAN = '4111111111111111'

describe('bank cards', () => {
    const app = useMockedApp()

    it('lists a card with its last four digits only', async () => {
        app.mock.state.signedIn = true
        app.open('/bank-cards')

        expect(await screen.findByText('•••• 5678')).toBeTruthy()
        expect(document.body.textContent).not.toContain('4543600000005678')
    })

    it('adds a card and keeps no card data on the client', async () => {
        app.mock.state.signedIn = true
        app.open('/bank-cards/new')
        await userEvent.type(await screen.findByLabelText('Kart adı'), 'Yedek')
        await userEvent.type(screen.getByLabelText('Kart numarası'), PAN)
        await userEvent.type(screen.getByLabelText('SKT (AA/YY)'), '1299')
        await userEvent.type(screen.getByLabelText('CVV'), '123')
        await userEvent.click(screen.getByRole('button', { name: 'Kaydet' }))

        expect(await screen.findByText('•••• 1111')).toBeTruthy()
        expect(window.location.pathname).toBe('/bank-cards')
        const client = JSON.stringify([
            app
                .queryClient()
                .getQueryCache()
                .getAll()
                .map(query => query.state.data),
            app
                .queryClient()
                .getMutationCache()
                .getAll()
                .map(mutation => mutation.state.variables),
        ])
        expect(client).not.toContain(PAN)
        expect(client).not.toContain('"cvv"')
        expect(document.body.textContent).not.toContain(PAN)
    })

    it('rejects a number that fails the Luhn check', async () => {
        app.mock.state.signedIn = true
        app.open('/bank-cards/new')
        await userEvent.type(await screen.findByLabelText('Kart adı'), 'Yedek')
        await userEvent.type(
            screen.getByLabelText('Kart numarası'),
            '4111111111111112'
        )
        await userEvent.type(screen.getByLabelText('SKT (AA/YY)'), '1299')
        await userEvent.type(screen.getByLabelText('CVV'), '123')
        await userEvent.click(screen.getByRole('button', { name: 'Kaydet' }))

        expect(
            await screen.findByText('Geçerli bir kart numarası gir.')
        ).toBeTruthy()
        expect(app.mock.state.customerBankCards).toHaveLength(1)
    })

    it('renames a card using the name alone', async () => {
        app.mock.state.signedIn = true
        app.open('/bank-cards/bc000000-0000-4000-8000-000000000001')
        const name = await screen.findByLabelText('Kart adı')
        expect(screen.queryByLabelText('CVV')).toBeNull()
        await userEvent.clear(name)
        await userEvent.type(name, 'Maaş 2')
        await userEvent.click(screen.getByRole('button', { name: 'Kaydet' }))

        expect(await screen.findByText('Maaş 2')).toBeTruthy()
    })

    it('deletes a card after confirming', async () => {
        app.mock.state.signedIn = true
        app.open('/bank-cards/bc000000-0000-4000-8000-000000000001')
        await userEvent.click(
            await screen.findByRole('button', { name: 'Kartı sil' })
        )
        await userEvent.click(
            within(await screen.findByRole('alertdialog')).getByRole('button', {
                name: 'Kartı sil',
            })
        )

        await waitFor(() => {
            expect(app.mock.state.customerBankCards).toHaveLength(0)
        })
    })
})
