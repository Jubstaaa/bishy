import { OTP_CODE, THROTTLED_PHONE, WRONG_PIN } from '@bishy/mocks'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'

import { API_URL, useMockedApp } from '@/testing'

describe('forgot PIN', () => {
    const app = useMockedApp()

    async function requestCode(phone: string) {
        app.open('/login')
        await userEvent.click(
            await screen.findByRole('link', { name: 'PIN kodumu unuttum' })
        )
        await userEvent.type(
            await screen.findByLabelText('Telefon numarası'),
            phone
        )
        await userEvent.click(
            screen.getByRole('button', { name: 'Kod gönder' })
        )
    }

    async function enterCode(code: string) {
        await userEvent.type(
            await screen.findByLabelText('Doğrulama kodu'),
            code
        )
        await userEvent.click(screen.getByRole('button', { name: 'Doğrula' }))
    }

    async function enterPins(pin: string, again: string) {
        await userEvent.type(await screen.findByLabelText('Yeni PIN'), pin)
        await userEvent.type(screen.getByLabelText('Yeni PIN (tekrar)'), again)
        await userEvent.click(
            screen.getByRole('button', { name: 'PIN kodunu sıfırla' })
        )
    }

    it('resets the PIN with the phone number, the SMS code and the new PIN', async () => {
        let requested: unknown
        let reset: unknown
        app.server.use(
            http.post(`${API_URL}/Auth/ForgotPassword`, async ({ request }) => {
                requested = await request.json()
                return HttpResponse.json({
                    expireDate: '2030-01-01T00:00:00Z',
                    refreshTokenExpireDate: '2030-01-08T00:00:00Z',
                    timezone: 'Europe/Istanbul',
                    type: 5,
                })
            }),
            http.put(`${API_URL}/Auth/ResetPassword`, async ({ request }) => {
                reset = await request.json()
                return HttpResponse.json({})
            })
        )
        await requestCode('5551234567')
        expect((await axe(document.body)).violations).toEqual([])
        await enterCode(OTP_CODE)
        await enterPins('135790', '135790')

        expect(await screen.findByText(/PIN kodun güncellendi/u)).toBeTruthy()
        expect(screen.getByRole('link', { name: 'Girişe dön' })).toBeTruthy()
        expect(requested).toEqual({ username: '+905551234567' })
        expect(reset).toEqual({
            password: '135790',
            passwordVerify: '135790',
        })
    })

    it('counts down before the code can be sent again', async () => {
        await requestCode('5551234567')

        const resend = await screen.findByRole('button', {
            name: /Tekrar gönder \(\d+ sn\)/u,
        })
        expect((resend as HTMLButtonElement).disabled).toBe(true)
    })

    it('shows the message of the API when the phone is unknown or throttled', async () => {
        await requestCode('5550000000')

        expect(await screen.findByText('Kullanıcı bulunamadı.')).toBeTruthy()
        await userEvent.clear(screen.getByLabelText('Telefon numarası'))
        await userEvent.type(
            screen.getByLabelText('Telefon numarası'),
            THROTTLED_PHONE.slice(3)
        )
        await userEvent.click(
            screen.getByRole('button', { name: 'Kod gönder' })
        )

        expect(await screen.findByText(/Çok fazla deneme/u)).toBeTruthy()
    })

    it('keeps the code step open when the code is wrong', async () => {
        await requestCode('5551234567')
        await enterCode('000111')

        expect(await screen.findByText('Doğrulama kodu hatalı.')).toBeTruthy()
        expect(screen.getByLabelText('Doğrulama kodu')).toBeTruthy()
    })

    it('asks for six digits and the same PIN twice before calling the API', async () => {
        let called = false
        app.server.use(
            http.put(`${API_URL}/Auth/ResetPassword`, () => {
                called = true
                return HttpResponse.json({})
            })
        )
        await requestCode('5551234567')
        await enterCode(OTP_CODE)
        await enterPins('1357', '1357')

        expect(
            (await screen.findAllByText('PIN 6 haneli olmalı.')).length
        ).toBe(1)
        await userEvent.clear(screen.getByLabelText('Yeni PIN'))
        await userEvent.clear(screen.getByLabelText('Yeni PIN (tekrar)'))
        await enterPins('135790', '135791')

        expect(await screen.findByText('PIN kodları eşleşmiyor.')).toBeTruthy()
        expect(called).toBe(false)
    })

    it('starts over with the message when the API rejects the new PIN', async () => {
        await requestCode('5551234567')
        await enterCode(OTP_CODE)
        await enterPins(WRONG_PIN, WRONG_PIN)

        expect(
            await screen.findByText('Bu PIN kodu kullanılamaz.')
        ).toBeTruthy()
        expect(await screen.findByLabelText('Telefon numarası')).toBeTruthy()
    })
})
