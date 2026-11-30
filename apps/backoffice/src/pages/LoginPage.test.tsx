import { OTP_CODE, WRONG_PASSWORD } from '@bishy/mocks'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import { useMockedApp } from '@/testing'

describe('login', () => {
    const app = useMockedApp()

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
})
