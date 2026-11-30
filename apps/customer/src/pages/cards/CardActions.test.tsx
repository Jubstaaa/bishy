import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import { useMockedApp } from '@/testing'

const CARD = '/cards/f1000000-0000-4000-8000-000000000001'

describe('card actions', () => {
    const app = useMockedApp()

    it('offers creating and activating a card on the list', async () => {
        app.mock.state.signedIn = true
        app.open('/cards')

        expect(
            await screen.findByRole('link', { name: 'Kart oluştur' })
        ).toBeTruthy()
        expect(
            screen.getByRole('link', { name: 'Fiziksel kartını aktive et' })
        ).toBeTruthy()
    })

    it('creates the chosen card type', async () => {
        app.mock.state.signedIn = true
        app.open('/cards/new')
        await userEvent.click(
            await screen.findByRole('radio', { name: /Bishy Fiziksel Kart/ })
        )
        await userEvent.click(
            screen.getByRole('button', { name: 'Kartı oluştur' })
        )

        expect(
            await screen.findByText('Kart başarıyla oluşturuldu.')
        ).toBeTruthy()
        expect(app.mock.state.customerCards.at(-1)?.isVirtual).toBe(false)
    })

    it('activates a physical card without keeping its data', async () => {
        app.mock.state.signedIn = true
        app.open('/cards/activate')
        await userEvent.type(
            await screen.findByLabelText('Kart numarası'),
            '4111111111111111'
        )
        await userEvent.type(screen.getByLabelText('SKT (AA/YY)'), '1299')
        await userEvent.type(screen.getByLabelText('CVV'), '123')
        await userEvent.click(screen.getByRole('button', { name: 'Aktive et' }))

        expect(
            await screen.findByText('Fiziksel kartın aktive edildi.')
        ).toBeTruthy()
        const mutations = JSON.stringify(
            app
                .queryClient()
                .getMutationCache()
                .getAll()
                .map(mutation => mutation.state.variables)
        )
        expect(mutations).not.toContain('4111111111111111')
        expect(mutations).not.toContain('"cvv"')
    })

    it('rejects an activation with a bad card number', async () => {
        app.mock.state.signedIn = true
        app.open('/cards/activate')
        await userEvent.type(
            await screen.findByLabelText('Kart numarası'),
            '4111111111111112'
        )
        await userEvent.click(screen.getByRole('button', { name: 'Aktive et' }))

        expect(
            await screen.findByText('Geçerli bir kart numarası gir.')
        ).toBeTruthy()
    })

    it('switches online payment and the card status', async () => {
        app.mock.state.signedIn = true
        app.open(CARD)
        const online = await screen.findByRole('switch', {
            name: 'İnternetten ödeme',
        })
        await userEvent.click(online)
        await waitFor(() => {
            expect(app.mock.state.customerCards[0]?.useOnlinePayment).toBe(
                false
            )
        })
        await userEvent.click(
            screen.getByRole('switch', { name: 'Temassız ödeme' })
        )
        await waitFor(() => {
            expect(app.mock.state.customerCards[0]?.useContactlessPayment).toBe(
                true
            )
        })
        await userEvent.click(
            screen.getByRole('switch', { name: 'Kart kullanıma açık' })
        )
        await waitFor(() => {
            expect(app.mock.state.customerCards[0]?.isActive).toBe(false)
        })
        expect(
            screen
                .getByRole('switch', { name: 'İnternetten ödeme' })
                .getAttribute('aria-checked')
        ).toBe('false')
    })

    it('reports a card lost or stolen only after confirming', async () => {
        app.mock.state.signedIn = true
        app.open(CARD)
        await userEvent.click(
            await screen.findByRole('button', { name: 'Kayıp/çalıntı bildir' })
        )
        expect(app.mock.state.customerCards[0]?.isBlocked).toBe(false)
        const dialog = await screen.findByRole('alertdialog')
        await userEvent.click(
            within(dialog).getByRole('button', { name: 'Bildir ve kapat' })
        )

        expect(await screen.findByText(/kullanıma kapalı/)).toBeTruthy()
        expect(app.mock.state.customerCards[0]?.isBlocked).toBe(true)
        expect(
            screen
                .getByRole('switch', { name: 'Kart kullanıma açık' })
                .hasAttribute('disabled')
        ).toBe(true)
    })
})
