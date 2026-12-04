import { OTP_CODE } from '@bishy/mocks'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'

import { useMockedApp } from '@/testing'

describe('forgot password', () => {
    const app = useMockedApp()

    it('resets the password with the e-mail, the code and the new password', async () => {
        app.open('/login')
        await userEvent.click(
            await screen.findByRole('link', { name: 'Şifremi unuttum' })
        )
        await userEvent.type(
            await screen.findByLabelText('E-posta'),
            'merve.kaya@kahvedunyasi.example'
        )
        await userEvent.click(
            screen.getByRole('button', { name: 'Kod gönder' })
        )
        expect((await axe(document.body)).violations).toEqual([])
        await userEvent.type(
            await screen.findByLabelText('Doğrulama kodu'),
            OTP_CODE
        )
        await userEvent.click(screen.getByRole('button', { name: 'Doğrula' }))
        await userEvent.type(
            await screen.findByLabelText('Yeni şifre'),
            'Yeni-sifre-1'
        )
        await userEvent.type(
            screen.getByLabelText('Yeni şifre (tekrar)'),
            'Yeni-sifre-1'
        )
        await userEvent.click(
            screen.getByRole('button', { name: 'Şifreyi sıfırla' })
        )

        expect(await screen.findByText(/Şifren güncellendi/u)).toBeTruthy()
        expect(screen.getByRole('link', { name: 'Girişe dön' })).toBeTruthy()
    })

    it('rejects an unknown e-mail with the message of the API', async () => {
        app.open('/forgot-password')
        await userEvent.type(
            await screen.findByLabelText('E-posta'),
            'yok@example.com'
        )
        await userEvent.click(
            screen.getByRole('button', { name: 'Kod gönder' })
        )

        expect(await screen.findByText('Kullanıcı bulunamadı.')).toBeTruthy()
    })
})
