import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import { useMockedApp } from '@/testing'

describe('cards', () => {
    const app = useMockedApp()

    it('lists the cards with a masked number and opens one', async () => {
        app.mock.state.signedIn = true
        app.open('/cards')
        await userEvent.click(
            await screen.findByRole('link', { name: 'Bishy Sanal Kart' })
        )

        expect(
            await screen.findByRole('heading', { name: 'Bishy Sanal Kart' })
        ).toBeTruthy()
        expect(window.location.pathname).toBe(
            '/cards/f1000000-0000-4000-8000-000000000001'
        )
        expect(screen.getAllByText('•••• 1234').length).toBeGreaterThan(0)
        expect(screen.getByText('ELIF YILMAZ')).toBeTruthy()
        expect(screen.getByText('08/29')).toBeTruthy()
        expect(screen.getByText('Sanal kart')).toBeTruthy()
    })

    it('never shows the full card number or the security code', async () => {
        app.mock.state.signedIn = true
        app.open('/cards/f1000000-0000-4000-8000-000000000001')
        await screen.findByText('ELIF YILMAZ')

        expect(document.body.textContent).not.toContain('5400123412341234')
        expect(document.body.textContent).not.toContain('123 ')
        expect(screen.getByText(/tamamı ve güvenlik kodu/)).toBeTruthy()
    })

    it('keeps no card number or security code in the query cache', async () => {
        app.mock.state.signedIn = true
        app.open('/cards')
        await screen.findAllByText('•••• 1234')
        await userEvent.click(
            screen.getByRole('link', { name: 'Bishy Sanal Kart' })
        )
        await screen.findByText('ELIF YILMAZ')

        const cached = JSON.stringify(
            app
                .queryClient()
                .getQueryCache()
                .getAll()
                .map(query => query.state.data)
        )
        expect(cached).toContain('"lastFour":"1234"')
        expect(cached).not.toContain('5400123412341234')
        expect(cached).not.toContain('5400987698765678')
        expect(cached).not.toContain('cvv')
        expect(cached).not.toContain('"number"')
    })

    it('shows the status of a blocked card', async () => {
        app.mock.state.signedIn = true
        app.open('/cards')

        expect((await screen.findAllByText('Bloklu')).length).toBeGreaterThan(0)
    })

    it('says so when the card does not exist', async () => {
        app.mock.state.signedIn = true
        app.open('/cards/f1000000-0000-4000-8000-0000000000ff')

        expect(await screen.findByRole('alert')).toBeTruthy()
    })
})
