import { customerProfile } from '@bishy/mocks'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'

import { API_URL, useMockedApp } from '@/testing'

describe('session gates', () => {
    const app = useMockedApp()

    it('asks for the identity and serial number before address verification', async () => {
        let body: unknown
        let verified = false
        app.server.use(
            http.get(`${API_URL}/Customer/Users/Profile`, () =>
                HttpResponse.json({
                    ...customerProfile,
                    isAddressVerified: verified,
                })
            ),
            http.post(
                `${API_URL}/Customer/Verifications/Address`,
                async ({ request }) => {
                    body = await request.json()
                    verified = true
                    return HttpResponse.json({})
                }
            )
        )
        app.mock.state.signedIn = true
        app.open('/')
        await screen.findByRole('heading', { name: 'Adres doğrulama' })
        expect((await axe(document.body)).violations).toEqual([])

        await userEvent.type(
            screen.getByLabelText('Kimlik numarası'),
            '10000000146'
        )
        await userEvent.type(
            screen.getByLabelText('Seri numarası'),
            'a01b23456'
        )
        await userEvent.click(
            screen.getByRole('button', { name: 'Adresimi doğrula' })
        )

        expect(await screen.findByText('Merhaba, Elif')).toBeTruthy()
        expect(body).toEqual({
            identityNumber: '10000000146',
            serialNumber: 'A01B23456',
        })
    })

    it('forces a new PIN when the PIN has expired', async () => {
        app.server.use(
            http.get(`${API_URL}/Customer/Users/Profile`, () =>
                HttpResponse.json({
                    ...customerProfile,
                    isPasswordExpired: true,
                })
            )
        )
        app.mock.state.signedIn = true
        app.open('/')

        expect(
            await screen.findByRole('heading', {
                name: 'PIN kodunu yenile',
            })
        ).toBeTruthy()
        expect(screen.getByLabelText('Mevcut PIN')).toBeTruthy()
    })
})
