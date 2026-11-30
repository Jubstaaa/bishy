import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import { useMockedApp } from '@/testing'

describe('dashboard', () => {
    const app = useMockedApp()

    it('counts the unread and all notifications of the brand', async () => {
        app.mock.state.signedIn = true
        app.open('/')

        const unread = (await screen.findByText('Okunmamış bildirim'))
            .parentElement?.parentElement
        const total =
            screen.getByText('Toplam bildirim').parentElement?.parentElement
        expect(within(unread!).getByText('30')).toBeTruthy()
        expect(within(total!).getByText('45')).toBeTruthy()
    })

    it('offers every page of the brand in the menu', async () => {
        app.mock.state.signedIn = true
        app.open('/')

        for (const name of ['Genel bakış', 'Bildirimler', 'Profil'])
            expect(await screen.findByRole('link', { name })).toBeTruthy()
    })

    it('opens the navigation in a drawer on small screens', async () => {
        app.mock.state.signedIn = true
        app.open('/')
        await userEvent.click(
            await screen.findByRole('button', { name: 'Menüyü aç' })
        )
        const drawer = await screen.findByRole('dialog')
        await userEvent.click(
            within(drawer).getByRole('link', { name: 'Profil' })
        )

        expect(
            await screen.findByRole('heading', { name: 'Profil' })
        ).toBeTruthy()
        expect(screen.queryByRole('dialog')).toBeNull()
    })

    it('says so when the page does not exist', async () => {
        app.mock.state.signedIn = true
        app.open('/missing')

        expect(await screen.findByText('Sayfa bulunamadı')).toBeTruthy()
    })
})
