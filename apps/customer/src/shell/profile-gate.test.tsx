import { customerProfile, OTP_CODE } from '@bishy/mocks'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'

import { API_URL, useMockedApp } from '@/testing'

describe('session gates', () => {
    const app = useMockedApp()

    const profileWith = (flags: Partial<typeof customerProfile>) =>
        http.get(`${API_URL}/Customer/Users/Profile`, () =>
            HttpResponse.json({ ...customerProfile, ...flags })
        )

    it('forces the PIN change before anything else', async () => {
        app.mock.state.signedIn = true
        app.server.use(
            profileWith({ isAddressVerified: false, isPasswordExpired: true })
        )
        app.open('/cards')

        expect(
            await screen.findByRole('heading', { name: 'PIN kodunu yenile' })
        ).toBeTruthy()
        expect(window.location.pathname).toBe('/change-pin-required')
        expect((await axe(document.body)).violations).toEqual([])
    })

    it('forces the address verification when it is missing', async () => {
        app.mock.state.signedIn = true
        app.server.use(profileWith({ isAddressVerified: false }))
        app.open('/')

        expect(
            await screen.findByRole('heading', { name: 'Adres doğrulama' })
        ).toBeTruthy()
        expect(window.location.pathname).toBe('/verify-address')
    })

    it('sends a verified customer away from a gate page', async () => {
        app.mock.state.signedIn = true
        app.open('/verify-address')

        expect(await screen.findByText('Merhaba, Elif')).toBeTruthy()
        expect(window.location.pathname).toBe('/')
    })

    it('shows the failed login attempts once after signing in', async () => {
        app.server.use(
            http.post(`${API_URL}/Auth/Login/Verify`, () => {
                app.mock.state.signedIn = true
                return HttpResponse.json({
                    expireDate: '2030-01-01T00:00:00Z',
                    refreshTokenExpireDate: '2030-01-08T00:00:00Z',
                    timezone: 'Europe/Istanbul',
                    type: 0,
                    unauthorizedAttempts: [
                        {
                            date: '2026-11-20T10:30:00Z',
                            operatingSystem: 'Android',
                        },
                    ],
                })
            })
        )
        app.open('/login')
        await userEvent.type(
            await screen.findByLabelText('Telefon numarası'),
            '5551234567'
        )
        await userEvent.type(screen.getByLabelText('PIN kodu'), '482910')
        await userEvent.click(screen.getByRole('button', { name: 'Devam et' }))
        await userEvent.type(
            await screen.findByLabelText('SMS ile gelen kod'),
            OTP_CODE
        )
        await userEvent.click(screen.getByRole('button', { name: 'Giriş yap' }))

        const dialog = await screen.findByRole('dialog', {
            name: 'Başarısız giriş denemeleri',
        })
        expect(dialog.textContent).toContain('Android')
        await userEvent.click(screen.getByRole('button', { name: 'Tamam' }))

        expect(screen.queryByRole('dialog')).toBeNull()
    })
})
