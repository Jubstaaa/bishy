import { OTP_CODE, WRONG_PASSWORD } from '@bishy/mocks'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { describe, expect, it } from 'vitest'

import { API_URL, useMockedApp } from '@/testing'

describe('login', () => {
    const app = useMockedApp()

    async function submitCredentials(password: string) {
        await userEvent.type(
            await screen.findByLabelText('E-posta'),
            'merve.kaya@kahvedunyasi.example'
        )
        await userEvent.type(screen.getByLabelText('Şifre'), password)
        await userEvent.click(screen.getByRole('button', { name: 'Devam et' }))
    }

    it('sends a signed out visitor to the login page', async () => {
        app.open('/notifications')
        expect(
            await screen.findByRole('heading', { name: 'Marka paneline giriş' })
        ).toBeTruthy()
        expect(window.location.pathname).toBe('/login')
    })

    it('signs in as a brand user with the password and the one time code', async () => {
        let loginHeaders: Headers | undefined
        app.server.use(
            http.post(`${API_URL}/Auth/Login`, ({ request }) => {
                loginHeaders = request.headers
                return HttpResponse.json({
                    expireDate: '2030-01-01T00:00:00Z',
                    refreshTokenExpireDate: '2030-01-08T00:00:00Z',
                    timezone: 'Europe/Istanbul',
                    type: 1,
                })
            })
        )
        app.open('/login')
        await submitCredentials('secret')
        await userEvent.type(
            await screen.findByLabelText('Doğrulama kodu'),
            OTP_CODE
        )
        await userEvent.click(screen.getByRole('button', { name: 'Giriş yap' }))

        expect(await screen.findByText('Okunmamış bildirim')).toBeTruthy()
        expect(screen.getByText('Merve Kaya')).toBeTruthy()
        expect(loginHeaders?.get('User-Type')).toBe('2')
        expect(loginHeaders?.get('X-Auth-Mode')).toBe('cookie')
    })

    it('shows the message of the API when the password is wrong', async () => {
        app.open('/login')
        await submitCredentials(WRONG_PASSWORD)

        expect(
            await screen.findByText('Kullanıcı adı veya şifre hatalı.')
        ).toBeTruthy()
    })

    it('returns to the page the visitor came from after signing in', async () => {
        app.open('/profile')
        await submitCredentials('secret')
        await userEvent.type(
            await screen.findByLabelText('Doğrulama kodu'),
            OTP_CODE
        )
        await userEvent.click(screen.getByRole('button', { name: 'Giriş yap' }))

        expect(await screen.findByText('Pazarlama müdürü')).toBeTruthy()
        expect(window.location.pathname).toBe('/profile')
    })

    it('signs out from the user menu', async () => {
        app.mock.state.signedIn = true
        app.open('/')
        await userEvent.click(
            await screen.findByRole('button', { name: 'Kullanıcı menüsü' })
        )
        await userEvent.click(
            await screen.findByRole('menuitem', { name: 'Çıkış yap' })
        )

        expect(
            await screen.findByRole('heading', { name: 'Marka paneline giriş' })
        ).toBeTruthy()
        expect(app.mock.state.signedIn).toBe(false)
    })
})
