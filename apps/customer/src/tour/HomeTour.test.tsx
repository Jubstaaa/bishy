import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'

import { useMockedApp } from '@/testing'
import { hasSeenTour, TOUR_SEEN_KEY } from '@/tour/seen'

describe('first login tour', () => {
    const app = useMockedApp()

    async function openHome() {
        app.mock.state.signedIn = true
        app.open('/')
        await screen.findByText('Merhaba, Elif')
    }

    it('starts on the first visit, is accessible and is remembered once finished', async () => {
        localStorage.removeItem(TOUR_SEEN_KEY)
        await openHome()

        const popover = await screen.findByRole('dialog')
        expect(popover.textContent).toContain('Profilim')
        expect(popover.textContent).toContain(
            'Profil detaylarına ve ekstra menü seçeneklerine buradan ulaşabilirsin.'
        )
        expect((await axe(document.body)).violations).toEqual([])
        for (const title of ['BishyÇark', 'Hikayeler', 'Hesaplar']) {
            await userEvent.click(screen.getByRole('button', { name: 'İleri' }))
            expect((await screen.findByRole('dialog')).textContent).toContain(
                title
            )
        }
        await userEvent.click(screen.getByRole('button', { name: 'Tamam' }))

        expect(screen.queryByRole('dialog')).toBeNull()
        expect(hasSeenTour()).toBe(true)
    })

    it('can be skipped with the keyboard and then stays away', async () => {
        localStorage.removeItem(TOUR_SEEN_KEY)
        await openHome()
        await screen.findByRole('dialog')
        await userEvent.keyboard('{Escape}')

        expect(screen.queryByRole('dialog')).toBeNull()
        expect(hasSeenTour()).toBe(true)
    })

    it('does not start again once seen', async () => {
        await openHome()

        expect(screen.queryByRole('dialog')).toBeNull()
    })

    it('restarts from the profile page', async () => {
        app.mock.state.signedIn = true
        app.open('/profile')
        await userEvent.click(
            await screen.findByRole('button', { name: 'Turu yeniden başlat' })
        )

        expect(await screen.findByRole('dialog')).toBeTruthy()
    })
})
