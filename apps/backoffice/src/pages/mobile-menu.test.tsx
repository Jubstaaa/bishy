import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import { useMockedApp } from '@/testing'

describe('mobile menu', () => {
    const app = useMockedApp()

    it('opens the navigation in a drawer and closes it after a choice', async () => {
        app.mock.state.signedIn = true
        app.open('/')
        await userEvent.click(
            await screen.findByRole('button', { name: 'Menüyü aç' })
        )

        const drawer = await screen.findByRole('dialog')
        await userEvent.click(
            await within(drawer).findByRole('link', { name: 'Hesaplar' })
        )

        expect(
            await screen.findByRole('heading', { name: 'Hesaplar' })
        ).toBeTruthy()
        expect(screen.queryByRole('dialog')).toBeNull()
    })
})
