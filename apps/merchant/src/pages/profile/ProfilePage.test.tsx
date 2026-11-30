import { WRONG_PASSWORD } from '@bishy/mocks'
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
        await screen.findByText('Pazarlama müdürü')
    }

    async function fillPasswords(current: string, next: string, again: string) {
        await userEvent.type(screen.getByLabelText('Mevcut şifre'), current)
        await userEvent.type(screen.getByLabelText('Yeni şifre'), next)
        await userEvent.type(
            screen.getByLabelText('Yeni şifre (tekrar)'),
            again
        )
        await userEvent.click(
            screen.getByRole('button', { name: 'Şifreyi değiştir' })
        )
    }

    it('shows the brand user and the account manager', async () => {
        await openProfile()
        expect(screen.getAllByText('Merve Kaya').length).toBeGreaterThan(0)
        expect(screen.getByText('merve.kaya@kahvedunyasi.example')).toBeTruthy()
        expect(screen.getByText('Ayşe Demir')).toBeTruthy()
        expect(screen.getByText('ayse.demir@bishy.example')).toBeTruthy()
    })

    it('changes the password', async () => {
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
        await fillPasswords('old-secret', 'new-secret', 'new-secret')

        expect(await screen.findByText('Şifren güncellendi.')).toBeTruthy()
        expect(body).toEqual({
            currentPassword: 'old-secret',
            newPassword: 'new-secret',
            newPasswordVerify: 'new-secret',
        })
        expect(
            screen.getByLabelText<HTMLInputElement>('Mevcut şifre').value
        ).toBe('')
    })

    it('asks for the same new password twice before calling the API', async () => {
        let called = false
        app.server.use(
            http.put(`${API_URL}/Common/Users/Password`, () => {
                called = true
                return HttpResponse.json({})
            })
        )
        await openProfile()
        await fillPasswords('old-secret', 'new-secret', 'other-secret')

        expect(await screen.findByText('Şifreler eşleşmiyor.')).toBeTruthy()
        expect(called).toBe(false)
    })

    it('shows the message of the API when the current password is wrong', async () => {
        await openProfile()
        await fillPasswords(WRONG_PASSWORD, 'new-secret', 'new-secret')

        expect(await screen.findByText('Mevcut şifre hatalı.')).toBeTruthy()
    })

    it('shows the communication preferences read-only', async () => {
        await openProfile()
        expect(await screen.findByText('İletişim tercihleri')).toBeTruthy()
        expect(await screen.findByText('Açık')).toBeTruthy()
        expect(screen.getByText('Kapalı')).toBeTruthy()
        expect(screen.getByText(/henüz desteklenmiyor/u)).toBeTruthy()
    })

    it('uploads a new profile picture as base64', async () => {
        let body: unknown
        app.server.use(
            http.put(`${API_URL}/Common/Users/Profile`, async ({ request }) => {
                body = await request.json()
                return HttpResponse.json({})
            })
        )
        await openProfile()
        const submit = screen.getByRole('button', { name: 'Fotoğrafı kaydet' })
        expect(submit.hasAttribute('disabled')).toBe(true)
        await userEvent.upload(
            screen.getByLabelText<HTMLInputElement>('Profil fotoğrafı'),
            new File(['abc'], 'me.png', { type: 'image/png' })
        )
        await userEvent.click(submit)

        expect(
            await screen.findByText('Profil fotoğrafın güncellendi.')
        ).toBeTruthy()
        expect(body).toEqual({ image: 'YWJj' })
    })
})
