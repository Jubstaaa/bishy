import { employeeProfile, WRONG_PASSWORD } from '@bishy/mocks'
import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'

import { API_URL, useMockedApp } from '@/testing'

describe('profile', () => {
    const app = useMockedApp()

    async function openProfile() {
        app.mock.state.signedIn = true
        app.open('/profile')
        await screen.findByText('ayse.demir@bishy.example')
    }

    it('opens from the user menu and shows the employee', async () => {
        app.mock.state.signedIn = true
        app.open('/')
        await userEvent.click(
            await screen.findByRole('button', { name: 'Kullanıcı menüsü' })
        )
        await userEvent.click(
            await screen.findByRole('menuitem', { name: 'Profilim' })
        )

        expect(await screen.findByText('ayse.demir@bishy.example')).toBeTruthy()
        expect(window.location.pathname).toBe('/profile')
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
        await userEvent.type(
            screen.getByLabelText('Mevcut şifre'),
            'old-secret'
        )
        await userEvent.type(screen.getByLabelText('Yeni şifre'), 'new-secret')
        await userEvent.type(
            screen.getByLabelText('Yeni şifre (tekrar)'),
            'new-secret'
        )
        await userEvent.click(
            screen.getByRole('button', { name: 'Şifreyi değiştir' })
        )

        expect(await screen.findByText('Şifren güncellendi.')).toBeTruthy()
        expect(body).toEqual({
            currentPassword: 'old-secret',
            newPassword: 'new-secret',
            newPasswordVerify: 'new-secret',
        })
    })

    it('shows the message of the API when the current password is wrong', async () => {
        await openProfile()
        await userEvent.type(
            screen.getByLabelText('Mevcut şifre'),
            WRONG_PASSWORD
        )
        await userEvent.type(screen.getByLabelText('Yeni şifre'), 'new-secret')
        await userEvent.type(
            screen.getByLabelText('Yeni şifre (tekrar)'),
            'new-secret'
        )
        await userEvent.click(
            screen.getByRole('button', { name: 'Şifreyi değiştir' })
        )

        expect(await screen.findByText('Mevcut şifre hatalı.')).toBeTruthy()
    })

    it('removes the profile picture only after a confirmation', async () => {
        let removed = false
        app.server.use(
            http.get(`${API_URL}/Employee/Users/Profile`, () =>
                HttpResponse.json({
                    ...employeeProfile,
                    imageUrl: { large: 'https://cdn.bishy.example/me.png' },
                    permissions: app.mock.state.permissions,
                })
            ),
            http.delete(`${API_URL}/Common/Users/Picture`, () => {
                removed = true
                return HttpResponse.json({})
            })
        )
        await openProfile()

        await userEvent.click(
            screen.getByRole('button', { name: 'Profil fotoğrafını düzenle' })
        )
        await userEvent.click(
            await screen.findByRole('menuitem', { name: 'Fotoğrafı kaldır' })
        )
        expect(removed).toBe(false)
        await userEvent.click(
            within(await screen.findByRole('alertdialog')).getByRole('button', {
                name: 'Fotoğrafı kaldır',
            })
        )

        expect(
            await screen.findByText('Profil fotoğrafın kaldırıldı.')
        ).toBeTruthy()
        expect(removed).toBe(true)
    })

    it('has no axe violations', async () => {
        await openProfile()
        expect((await axe(document.body)).violations).toEqual([])
    })
})

describe('notification bell', () => {
    const app = useMockedApp()

    async function openBell(unread: number) {
        app.mock.state.signedIn = true
        app.open('/')
        await userEvent.click(
            await screen.findByRole('button', {
                name: `Bildirimler, ${String(unread)} okunmamış`,
            })
        )
    }

    it('shows the unread count and the latest notifications', async () => {
        await openBell(30)

        expect(
            await screen.findAllByRole('menuitem', {
                name: /Hesap bilgilendirmesi|Yeni kampanya|Ödeme dosyası/,
            })
        ).not.toHaveLength(0)
    })

    it('marks a notification read when it is chosen', async () => {
        await openBell(30)
        const unread = await screen.findAllByRole('img', { name: 'Okunmamış' })
        const first = unread[0]
        if (!first) throw new Error('no unread notification')
        await userEvent.click(first)

        expect(
            await screen.findByRole('button', {
                hidden: true,
                name: 'Bildirimler, 29 okunmamış',
            })
        ).toBeTruthy()
    })
})
