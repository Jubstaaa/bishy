import { LOCKED_PHONE } from '@bishy/mocks'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'

import { API_URL, useMockedApp } from '@/testing'

describe('blocked line', () => {
    const app = useMockedApp()

    async function signInLocked() {
        app.open('/login')
        await userEvent.type(
            await screen.findByLabelText('Telefon numarası'),
            LOCKED_PHONE.slice(3)
        )
        await userEvent.type(screen.getByLabelText('PIN kodu'), '482910')
        await userEvent.click(screen.getByRole('button', { name: 'Devam et' }))
    }

    it('offers to unblock the line and signs in afterwards', async () => {
        await signInLocked()
        const dialog = await screen.findByRole('alertdialog')

        expect((await axe(dialog)).violations).toEqual([])
        expect(dialog.textContent).toContain('Hat blokesini kaldır')
        await userEvent.click(
            screen.getByRole('button', { name: 'Blokeyi kaldır' })
        )

        expect(
            await screen.findByText(
                'Blokeyi kaldırdık, tekrar giriş yapmayı dene.'
            )
        ).toBeTruthy()
        expect(app.mock.state.lineUnblocked).toBe(true)
        await userEvent.click(screen.getByRole('button', { name: 'Devam et' }))

        expect(await screen.findByLabelText('SMS ile gelen kod')).toBeTruthy()
    })

    it('shows the API error when the unblock fails', async () => {
        app.server.use(
            http.put(`${API_URL}/Auth/UnblockLine`, () =>
                HttpResponse.json(
                    { error: 'Blokeyi şu an kaldıramadık.' },
                    { status: 400 }
                )
            )
        )
        await signInLocked()
        await userEvent.click(
            await screen.findByRole('button', { name: 'Blokeyi kaldır' })
        )

        expect(
            await screen.findByText('Blokeyi şu an kaldıramadık.')
        ).toBeTruthy()
        expect(app.mock.state.lineUnblocked).toBe(false)
    })
})
