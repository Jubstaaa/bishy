import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import { useMockedApp } from '@/testing'

describe('menu and transfers hubs', () => {
    const app = useMockedApp()

    it('lists the menu entries with their description', async () => {
        app.mock.state.signedIn = true
        app.open('/menu')

        expect(
            await screen.findByRole('heading', { name: 'Menü' })
        ).toBeTruthy()
        expect(
            screen.getByText(/Mevcut kartlarını görüntüleyebilir/)
        ).toBeTruthy()
        expect(screen.getByRole('link', { name: /Limitler/ })).toBeTruthy()
        expect(screen.queryByRole('link', { name: /Gönder/ })).toBeNull()
    })

    it('opens the transfers hub from the bottom navigation', async () => {
        app.mock.state.signedIn = true
        app.open('/')
        const nav = await screen.findByRole('navigation', {
            name: 'Alt gezinme',
        })
        await userEvent.click(
            within(nav).getByRole('link', { name: 'Para Aktar' })
        )

        expect(
            await screen.findByRole('heading', { name: 'Para Aktar' })
        ).toBeTruthy()
        for (const name of [
            'Para gönder',
            'Para istekleri',
            'Para yatır',
            'Para çek',
        ])
            expect(screen.getByRole('link', { name })).toBeTruthy()
    })
})
