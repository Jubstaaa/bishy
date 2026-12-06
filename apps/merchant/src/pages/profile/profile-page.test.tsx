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

    it('opens the crop dialog for a chosen profile picture', async () => {
        await openProfile()
        await userEvent.click(
            screen.getByRole('button', { name: 'Profil fotoğrafını düzenle' })
        )
        await userEvent.click(
            await screen.findByRole('menuitem', { name: 'Fotoğraf yükle' })
        )
        await userEvent.upload(
            screen.getByLabelText<HTMLInputElement>('Profil fotoğrafı'),
            new File(['abc'], 'me.png', { type: 'image/png' })
        )

        expect(
            await screen.findByRole('dialog', { name: 'Fotoğrafı kırp' })
        ).toBeTruthy()
    })
})
