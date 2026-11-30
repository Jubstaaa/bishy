import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import { useMockedApp } from '@/testing'

describe('market', () => {
    const app = useMockedApp()

    it('lists the rewards with the point balance and the history link', async () => {
        app.mock.state.signedIn = true
        app.open('/market')

        expect(await screen.findByText('Kahve Kuponu')).toBeTruthy()
        expect(screen.getByText('Toplam Puan 1.840')).toBeTruthy()
        expect(
            screen
                .getByRole('link', { name: 'Ödül Geçmişi' })
                .getAttribute('href')
        ).toBe('/market/history')
    })

    it('buys a reward after the confirmation', async () => {
        app.mock.state.signedIn = true
        app.open('/market')
        await userEvent.click(await screen.findByText('Kahve Kuponu'))

        await userEvent.click(
            await screen.findByRole('button', { name: 'Ödülü Al' })
        )
        const dialog = await screen.findByRole('alertdialog')
        expect(dialog.textContent).toContain('Hesabından 500 puan kullanılacak')
        await userEvent.click(
            within(dialog).getByRole('button', { name: 'Ödülü Al' })
        )

        expect(await screen.findByText('Ürün başarıyla alındı.')).toBeTruthy()
    })

    it('blocks a reward that costs more than the balance', async () => {
        app.mock.state.signedIn = true
        app.open('/market')
        await userEvent.click(await screen.findByText('Hediye Çeki'))

        const button = await screen.findByRole('button', { name: 'Ödülü Al' })
        expect(button.hasAttribute('disabled')).toBe(true)
        expect(screen.getByText('Bu ödül için puanın yetersiz.')).toBeTruthy()
    })

    it('shows the purchase history', async () => {
        app.mock.state.signedIn = true
        app.open('/market/history')

        expect(await screen.findByText('Kahve Kuponu')).toBeTruthy()
        expect(screen.getByText('500')).toBeTruthy()
    })
})
