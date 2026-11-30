import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'

import { useMockedApp } from '@/testing'

describe('home dashboard', () => {
    const app = useMockedApp()

    async function openHome() {
        app.mock.state.signedIn = true
        app.open('/')
        await screen.findByText('Toplam kullanıcı')
    }

    it('shows the four general tiles first', async () => {
        await openHome()

        expect(screen.getByText('35.324')).toBeTruthy()
        expect(screen.getByText('Kaydı tamamlanan kullanıcı')).toBeTruthy()
        expect(screen.getByText('Kaydı tamamlanmayan kullanıcı')).toBeTruthy()
        expect(screen.getByText('Cüzdanlardaki toplam bakiye')).toBeTruthy()
    })

    it('shows the 25 tiles of the last 24 hours in the second tab', async () => {
        await openHome()
        await userEvent.click(
            screen.getByRole('tab', { name: '24 saatlik raporlar' })
        )

        const panel = await screen.findByRole('tabpanel')
        expect(await within(panel).findByText('Transfer adedi')).toBeTruthy()
        expect(within(panel).getByText('QR ödeme tutarı')).toBeTruthy()
        expect(within(panel).getByText('Oluşturulan sanal kart')).toBeTruthy()
        expect(
            panel.querySelectorAll('[data-slot="card-title"]').length
        ).toBeGreaterThanOrEqual(25)
    })

    it('offers the Excel export in the 24 hour tab', async () => {
        await openHome()
        await userEvent.click(
            screen.getByRole('tab', { name: '24 saatlik raporlar' })
        )

        expect(
            await screen.findByRole('button', { name: 'Excel indir' })
        ).toHaveProperty('disabled', false)
    })

    it('has no axe violations in both tabs', async () => {
        await openHome()
        expect((await axe(document.body)).violations).toEqual([])
        await userEvent.click(
            screen.getByRole('tab', { name: '24 saatlik raporlar' })
        )
        await screen.findByText('Transfer adedi')
        expect((await axe(document.body)).violations).toEqual([])
    })
})
