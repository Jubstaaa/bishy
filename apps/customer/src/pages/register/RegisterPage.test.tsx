import { OTP_CODE, REGISTERED_PHONE } from '@bishy/mocks'
import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'

import { API_URL, useMockedApp } from '@/testing'

const AGREEMENTS = [/KVKK/u, /Açık Rıza/u, /Cüzdan/u, /Ticari/u]

describe('sign up', () => {
    const app = useMockedApp()

    async function startWith(phone: string, accept = true) {
        app.open('/register')
        await userEvent.type(
            await screen.findByLabelText('Telefon numarası'),
            phone
        )
        if (accept)
            for (const name of AGREEMENTS)
                await userEvent.click(screen.getByRole('checkbox', { name }))
        await userEvent.click(
            screen.getByRole('button', { name: 'Kod gönder' })
        )
    }

    async function chooseOption(label: string, option: string) {
        await userEvent.click(screen.getByRole('combobox', { name: label }))
        await userEvent.click(
            await screen.findByRole('option', { name: option })
        )
    }

    async function enterCode(code: string) {
        await userEvent.type(
            await screen.findByLabelText('Doğrulama kodu'),
            code
        )
        await userEvent.click(screen.getByRole('button', { name: 'Doğrula' }))
    }

    async function fillProfile() {
        await userEvent.type(await screen.findByLabelText('Ad'), 'Elif')
        await userEvent.type(screen.getByLabelText('Soyad'), 'Yılmaz')
        await userEvent.type(
            screen.getByLabelText('E-posta'),
            'elif@example.com'
        )
        await userEvent.type(screen.getByLabelText('PIN kodu'), '135790')
        await userEvent.type(
            screen.getByLabelText('PIN kodu (tekrar)'),
            '135790'
        )
        await userEvent.click(screen.getByRole('button', { name: 'Devam' }))
    }

    async function fillIdentity() {
        await userEvent.type(
            await screen.findByLabelText('T.C. kimlik numarası'),
            '10000000146'
        )
        await userEvent.type(
            screen.getByLabelText('Kimlik kartı seri numarası'),
            'A12B34567'
        )
        await userEvent.type(
            screen.getByLabelText('Doğum tarihi'),
            '1990-05-17'
        )
        await chooseOption('Cinsiyet', 'Kadın')
        await chooseOption('Ülke', 'Türkiye')
        await chooseOption('İl', 'İstanbul')
        await chooseOption('İlçe', 'Kadıköy')
        await chooseOption('Mahalle', 'Moda')
        await userEvent.type(
            screen.getByLabelText('Açık adres'),
            'Moda Caddesi No 1 Daire 2'
        )
        await userEvent.click(screen.getByRole('button', { name: 'Devam' }))
    }

    it('opens from the login page', async () => {
        app.open('/login')
        await userEvent.click(
            await screen.findByRole('link', { name: 'Hesap oluştur' })
        )

        expect(
            await screen.findByRole('heading', { name: 'Hesap oluştur' })
        ).toBeTruthy()
    })

    it('does not send the code before every agreement is accepted', async () => {
        let called = false
        app.server.use(
            http.post(`${API_URL}/Customer/Auth/Register`, () => {
                called = true
                return HttpResponse.json({})
            })
        )
        await startWith('5559876543', false)

        expect(
            await screen.findByText(/bütün anlaşmaları kabul etmelisin/u)
        ).toBeTruthy()
        expect(called).toBe(false)
    })

    it('shows the message of the API when the phone number is already registered', async () => {
        await startWith(REGISTERED_PHONE)

        expect(
            await screen.findByText('Bu telefon numarası zaten kullanımda.')
        ).toBeTruthy()
    })

    it('keeps the code step open when the code is wrong', async () => {
        await startWith('5559876543')
        await enterCode('000111')

        expect(await screen.findByText('Doğrulama kodu hatalı.')).toBeTruthy()
    })

    it('collects the profile and the identity and ends at the mobile verification step', async () => {
        const bodies: unknown[] = []
        let completed = false
        app.server.use(
            http.post(
                `${API_URL}/Customer/Auth/Register/Info`,
                async ({ request }) => {
                    bodies.push(await request.json())
                    return HttpResponse.json({})
                }
            ),
            http.post(`${API_URL}/Customer/Auth/Register/Complete`, () => {
                completed = true
                return HttpResponse.json({})
            })
        )
        await startWith('5559876543')
        expect((await axe(document.body)).violations).toEqual([])
        await enterCode(OTP_CODE)
        await fillProfile()
        await fillIdentity()

        const status = await screen.findByRole('status')
        expect(within(status).getByText(/mobil uygulamada/u)).toBeTruthy()
        expect(completed).toBe(false)
        expect(bodies).toHaveLength(2)
        expect(bodies[1]).toMatchObject({
            kyc: {
                gender: 2,
                identityNumber: '10000000146',
                neighbourhoodId: 'c0000000-0000-4000-8000-000000000004',
                serialNumber: 'A12B34567',
            },
        })
    })
})
