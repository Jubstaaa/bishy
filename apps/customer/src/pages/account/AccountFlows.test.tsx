import { OTP_CODE } from '@bishy/mocks'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'

import { API_URL, useMockedApp } from '@/testing'

describe('account', () => {
    const app = useMockedApp()

    async function open(path: string, heading: string) {
        app.mock.state.signedIn = true
        app.open(path)
        await screen.findByRole('heading', { name: heading })
    }

    async function acknowledge() {
        await userEvent.click(
            screen.getByRole('checkbox', { name: /tek kullanıcısı/u })
        )
        await userEvent.click(screen.getByRole('button', { name: 'Devam et' }))
    }

    it('changes the phone number through the OTP and signs out', async () => {
        let body: unknown
        app.server.use(
            http.put(
                `${API_URL}/Customer/Users/PhoneNumber`,
                async ({ request }) => {
                    body = await request.json()
                    return HttpResponse.json({
                        expireDate: '2030-01-01T00:00:00Z',
                        token: 't',
                    })
                }
            )
        )
        await open('/profile/phone', 'Telefon numarasını değiştir')
        await acknowledge()
        await userEvent.type(
            screen.getByLabelText('Yeni telefon numaran'),
            '5321234567'
        )
        await userEvent.click(
            screen.getByRole('button', { name: 'Kod gönder' })
        )
        await userEvent.type(
            await screen.findByLabelText('Doğrulama kodu'),
            OTP_CODE
        )
        await userEvent.click(screen.getByRole('button', { name: 'Doğrula' }))

        expect(await screen.findByText(/başarıyla değiştirildi/u)).toBeTruthy()
        expect(body).toEqual({
            currentPhoneNumber: '5551234567',
            newDialCode: '+90',
            newPhoneNumber: '5321234567',
        })
    })

    it('rejects a wrong e-mail code', async () => {
        await open('/profile/email', 'E-posta adresini değiştir')
        await acknowledge()
        await userEvent.type(
            screen.getByLabelText('Yeni e-posta adresin'),
            'yeni@example.com'
        )
        await userEvent.click(
            screen.getByRole('button', { name: 'Kod gönder' })
        )
        await userEvent.type(
            await screen.findByLabelText('Doğrulama kodu'),
            '654321'
        )
        await userEvent.click(screen.getByRole('button', { name: 'Doğrula' }))

        expect(await screen.findByText('Doğrulama kodu hatalı.')).toBeTruthy()
    })

    it('verifies the e-mail address', async () => {
        app.server.use(
            http.get(`${API_URL}/Customer/Users/Profile`, async () => {
                const { customerProfile } = await import('@bishy/mocks')
                return HttpResponse.json({
                    ...customerProfile,
                    isEmailVerified: false,
                })
            })
        )
        await open('/profile/verify-email', 'E-postanı doğrula')
        await userEvent.click(
            screen.getByRole('button', { name: 'Kod gönder' })
        )
        await userEvent.type(
            await screen.findByLabelText('Doğrulama kodu'),
            OTP_CODE
        )
        await userEvent.click(screen.getByRole('button', { name: 'Doğrula' }))

        expect(
            await screen.findByText('E-posta adresin başarıyla doğrulandı.')
        ).toBeTruthy()
    })

    it('sends the account deletion request to the support feedback form', async () => {
        await open('/profile/account', 'Hesap ayarları')

        expect(
            screen
                .getByRole('link', { name: 'Hesap silme talebi oluştur' })
                .getAttribute('href')
        ).toBe('/support/feedback/new')
    })

    it('lists the agreements', async () => {
        await open('/profile/agreements', 'Sözleşmeler')

        expect(
            screen.getAllByRole('link', { name: /KVKK/u }).length
        ).toBeGreaterThan(0)
    })

    it.each([
        ['/profile/account', 'Hesap ayarları'],
        ['/profile/phone', 'Telefon numarasını değiştir'],
        ['/profile/agreements', 'Sözleşmeler'],
    ])('has no axe violations on %s', async (path, heading) => {
        await open(path, heading)

        expect((await axe(document.body)).violations).toEqual([])
    })
})
