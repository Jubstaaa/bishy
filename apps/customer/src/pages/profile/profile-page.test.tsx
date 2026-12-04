import { WRONG_PIN } from '@bishy/mocks'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { describe, expect, it } from 'vitest'

import { API_URL, useMockedApp } from '@/testing'

describe('profile', () => {
    const app = useMockedApp()

    async function openProfile() {
        app.mock.state.signedIn = true
        app.open('/profile')
        await screen.findByText('elif.yilmaz@example.com')
    }

    async function fillPins(current: string, next: string, again: string) {
        await userEvent.type(screen.getByLabelText('Mevcut PIN'), current)
        await userEvent.type(screen.getByLabelText('Yeni PIN'), next)
        await userEvent.type(screen.getByLabelText('Yeni PIN (tekrar)'), again)
        await userEvent.click(
            screen.getByRole('button', { name: 'PIN kodunu değiştir' })
        )
    }

    it('shows the customer', async () => {
        await openProfile()

        expect(screen.getByText('+90 5551234567')).toBeTruthy()
        expect(screen.getByText('Doğrulandı')).toBeTruthy()
        expect(screen.getByText('BSH-4821-7730')).toBeTruthy()
        expect(screen.getByText('ELIF2025')).toBeTruthy()
    })

    it('changes the PIN', async () => {
        let body: unknown
        app.server.use(
            http.put(
                `${API_URL}/Common/Users/Password`,
                async ({ request }) => {
                    body = await request.json()
                    return HttpResponse.json({})
                }
            )
        )
        await openProfile()
        await fillPins('482910', '135790', '135790')

        expect(await screen.findByText('PIN kodun güncellendi.')).toBeTruthy()
        expect(body).toEqual({
            currentPassword: '482910',
            newPassword: '135790',
            newPasswordVerify: '135790',
        })
    })

    it('asks for six digits and the same PIN twice before calling the API', async () => {
        let called = false
        app.server.use(
            http.put(`${API_URL}/Common/Users/Password`, () => {
                called = true
                return HttpResponse.json({})
            })
        )
        await openProfile()
        await fillPins('482910', '1357', '1357')
        expect(
            (await screen.findAllByText('PIN 6 haneli olmalı.')).length
        ).toBe(2)

        await userEvent.clear(screen.getByLabelText('Yeni PIN'))
        await userEvent.clear(screen.getByLabelText('Yeni PIN (tekrar)'))
        await userEvent.type(screen.getByLabelText('Yeni PIN'), '135790')
        await userEvent.type(
            screen.getByLabelText('Yeni PIN (tekrar)'),
            '135791'
        )
        await userEvent.click(
            screen.getByRole('button', { name: 'PIN kodunu değiştir' })
        )

        expect(await screen.findByText('PIN kodları eşleşmiyor.')).toBeTruthy()
        expect(called).toBe(false)
    })

    it('shows the message of the API when the current PIN is wrong', async () => {
        await openProfile()
        await fillPins(WRONG_PIN, '135790', '135790')

        expect(await screen.findByText('Mevcut şifre hatalı.')).toBeTruthy()
    })
})
