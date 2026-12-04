import { STORE_LINKS } from '@bishy/content/stores'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import { useMockedApp } from '@/testing'

const NOTE = 'Hesabın yok mu? Mobil uygulamadan kayıt ol:'

describe('sign-up note on the customer login page', () => {
    const app = useMockedApp()

    it('sends a visitor without an account to the mobile app in both stores', async () => {
        app.open('/login')

        expect(await screen.findByText(NOTE)).toBeTruthy()
        expect(
            screen.getByRole('link', { name: 'App Store' }).getAttribute('href')
        ).toBe(STORE_LINKS.appStore)
        expect(
            screen
                .getByRole('link', { name: 'Google Play' })
                .getAttribute('href')
        ).toBe(STORE_LINKS.playStore)
    })

    it('hides the note while the SMS code is asked', async () => {
        app.open('/login')
        await userEvent.type(
            await screen.findByLabelText('Telefon numarası'),
            '5551234567'
        )
        await userEvent.type(screen.getByLabelText('PIN kodu'), '482910')
        await userEvent.click(screen.getByRole('button', { name: 'Devam et' }))

        expect(await screen.findByLabelText('SMS ile gelen kod')).toBeTruthy()
        expect(screen.queryByText(NOTE)).toBeNull()
    })
})
