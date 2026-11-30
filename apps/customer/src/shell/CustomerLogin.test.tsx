import { OTP_CODE, WRONG_PIN } from '@bishy/mocks'
import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { describe, expect, it } from 'vitest'

import { API_URL, useMockedApp } from '@/testing'

describe('customer login', () => {
    const app = useMockedApp()

    async function submitCredentials(phone: string, pin: string) {
        await userEvent.type(
            await screen.findByLabelText('Telefon numarası'),
            phone
        )
        await userEvent.type(screen.getByLabelText('PIN kodu'), pin)
        await userEvent.click(screen.getByRole('button', { name: 'Devam et' }))
    }

    it('sends a signed out visitor to the login page', async () => {
        app.open('/transactions')

        expect(
            await screen.findByRole('heading', { name: 'Bishy hesabına giriş' })
        ).toBeTruthy()
        expect(window.location.pathname).toBe('/login')
    })

    it('signs in with the phone number, the PIN and the SMS code in cookie mode', async () => {
        let loginBody: unknown
        let loginHeaders: Headers | undefined
        app.server.use(
            http.post(`${API_URL}/Auth/Login`, async ({ request }) => {
                loginBody = await request.json()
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
        await submitCredentials('0555 123 45 67', '482910')
        await userEvent.type(
            await screen.findByLabelText('SMS ile gelen kod'),
            OTP_CODE
        )
        await userEvent.click(screen.getByRole('button', { name: 'Giriş yap' }))

        expect(await screen.findByText('Merhaba, Elif')).toBeTruthy()
        expect(window.location.pathname).toBe('/')
        expect(loginBody).toEqual({
            password: '482910',
            username: '+905551234567',
        })
        expect(loginHeaders?.get('User-Type')).toBe('0')
        expect(loginHeaders?.get('X-Auth-Mode')).toBe('cookie')
    })

    it('asks for a valid phone number and a six digit PIN before calling the API', async () => {
        let called = false
        app.server.use(
            http.post(`${API_URL}/Auth/Login`, () => {
                called = true
                return HttpResponse.json({})
            })
        )
        app.open('/login')
        await submitCredentials('123', '12')

        expect(
            await screen.findByText('Geçerli bir telefon numarası gir.')
        ).toBeTruthy()
        expect(screen.getByText('PIN 6 haneli olmalı.')).toBeTruthy()
        expect(called).toBe(false)
    })

    it('shows the message of the API when the PIN is wrong', async () => {
        app.open('/login')
        await submitCredentials('5551234567', WRONG_PIN)

        expect(
            await screen.findByText('Kullanıcı adı veya şifre hatalı.')
        ).toBeTruthy()
    })

    it('shows the message of the API when the SMS code is wrong', async () => {
        app.open('/login')
        await submitCredentials('5551234567', '482910')
        await userEvent.type(
            await screen.findByLabelText('SMS ile gelen kod'),
            '000000'
        )
        await userEvent.click(screen.getByRole('button', { name: 'Giriş yap' }))

        expect(await screen.findByText('Doğrulama kodu hatalı.')).toBeTruthy()
    })

    it('sends a signed in customer from the login page to the home page', async () => {
        app.mock.state.signedIn = true
        app.open('/login')

        expect(await screen.findByText('Merhaba, Elif')).toBeTruthy()
        expect(window.location.pathname).toBe('/')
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
            await screen.findByRole('heading', { name: 'Bishy hesabına giriş' })
        ).toBeTruthy()
        expect(app.mock.state.signedIn).toBe(false)
    })

    it('keeps the customer signed in and says so when the server does not confirm the logout', async () => {
        app.mock.state.signedIn = true
        app.server.use(
            http.post(
                `${API_URL}/Auth/Cookie/Logout`,
                () => new HttpResponse(null, { status: 500 })
            )
        )
        app.open('/profile')
        await userEvent.click(
            await screen.findByRole('button', { name: 'Çıkış yap' })
        )
        await userEvent.click(
            within(await screen.findByRole('alertdialog')).getByRole('button', {
                name: 'Çıkış yap',
            })
        )

        expect(await screen.findByText('Çıkış başarısız')).toBeTruthy()
        expect(window.location.pathname).toBe('/profile')
    })
})
