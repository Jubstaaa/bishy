import { OTP_CODE, WRONG_PASSWORD } from '@bishy/mocks'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { afterEach, describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'

import { API_URL, useMockedApp } from '@/testing'

describe('login', () => {
    const app = useMockedApp()

    afterEach(() => {
        localStorage.clear()
    })

    async function submitCredentials(password: string) {
        await userEvent.type(
            await screen.findByLabelText('E-posta'),
            'ayse.demir@bishy.example'
        )
        await userEvent.type(screen.getByLabelText('Şifre'), password)
        await userEvent.click(screen.getByRole('button', { name: 'Devam et' }))
    }

    it('sends a signed out visitor to the login page', async () => {
        app.open('/customers')
        expect(
            await screen.findByRole('heading', {
                name: 'Yönetim paneline giriş',
            })
        ).toBeTruthy()
        expect(window.location.pathname).toBe('/login')
    })

    it('signs in with the password and the one time code', async () => {
        app.open('/login')
        await submitCredentials('secret')

        await userEvent.type(
            await screen.findByLabelText('Doğrulama kodu'),
            OTP_CODE
        )
        await userEvent.click(screen.getByRole('button', { name: 'Giriş yap' }))

        expect(await screen.findByText('Toplam kullanıcı')).toBeTruthy()
        expect(screen.getByText('Ayşe Demir')).toBeTruthy()
    })

    it('has no axe violations on the code step', async () => {
        app.open('/login')
        await submitCredentials('secret')
        await screen.findByLabelText('Doğrulama kodu')

        expect((await axe(document.body)).violations).toEqual([])
    })

    it('shows the message of the API when the password is wrong', async () => {
        app.open('/login')
        await submitCredentials(WRONG_PASSWORD)

        expect(
            await screen.findByText('Kullanıcı adı veya şifre hatalı.')
        ).toBeTruthy()
    })

    it('shows the message of the API when the code is wrong', async () => {
        app.open('/login')
        await submitCredentials('secret')

        await userEvent.type(
            await screen.findByLabelText('Doğrulama kodu'),
            '000000'
        )
        await userEvent.click(screen.getByRole('button', { name: 'Giriş yap' }))

        expect(await screen.findByText('Doğrulama kodu hatalı.')).toBeTruthy()
    })

    it('returns to the page the visitor came from after signing in', async () => {
        app.open('/customers')
        await submitCredentials('secret')
        await userEvent.type(
            await screen.findByLabelText('Doğrulama kodu'),
            OTP_CODE
        )
        await userEvent.click(screen.getByRole('button', { name: 'Giriş yap' }))

        expect(await screen.findByText('musteri0@bishy.example')).toBeTruthy()
        expect(window.location.pathname).toBe('/customers')
    })

    it('prefills the e-mail address when remember me was ticked', async () => {
        app.open('/login')
        await userEvent.click(await screen.findByLabelText('Beni hatırla'))
        await submitCredentials('secret')
        await userEvent.click(
            await screen.findByRole('button', { name: 'Geri dön' })
        )

        expect(
            (await screen.findByLabelText<HTMLInputElement>('E-posta')).value
        ).toBe('ayse.demir@bishy.example')
    })

    it('forgets the e-mail address when remember me is not ticked', async () => {
        app.open('/login')
        await submitCredentials('secret')
        await userEvent.click(
            await screen.findByRole('button', { name: 'Geri dön' })
        )

        expect(
            (await screen.findByLabelText<HTMLInputElement>('E-posta')).value
        ).toBe('')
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
            await screen.findByRole('heading', {
                name: 'Yönetim paneline giriş',
            })
        ).toBeTruthy()
        expect(app.mock.state.signedIn).toBe(false)
    })

    it('stays on the page and shows an error when the sign out fails', async () => {
        app.server.use(
            http.post(
                `${API_URL}/Auth/Cookie/Logout`,
                () => new HttpResponse(null, { status: 500 })
            )
        )
        app.mock.state.signedIn = true
        app.open('/')
        await userEvent.click(
            await screen.findByRole('button', { name: 'Kullanıcı menüsü' })
        )
        await userEvent.click(
            await screen.findByRole('menuitem', { name: 'Çıkış yap' })
        )

        expect(
            await screen.findByText('Çıkış yapılamadı, lütfen tekrar deneyin.')
        ).toBeTruthy()
        expect(window.location.pathname).toBe('/')
        expect(app.mock.state.signedIn).toBe(true)
    })
})
