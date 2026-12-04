import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'

import { useMockedApp } from '@/testing'

describe('notifications', () => {
    const app = useMockedApp()

    async function openNotifications() {
        app.mock.state.signedIn = true
        app.open('/notifications')
        await screen.findAllByText(
            /Hesap bilgilendirmesi|Yeni kampanya yayında|Ödeme dosyası işlendi/u
        )
    }

    it('shows the unread count in the header and lists the newest first', async () => {
        await openNotifications()

        expect(
            screen.getByRole('link', { name: 'Bildirimler, 30 okunmamış' })
        ).toBeTruthy()
        expect(screen.getByText('1 / 5')).toBeTruthy()
        expect((await axe(document.body)).violations).toEqual([])
    })

    it('marks all unread notifications of the page as read', async () => {
        await openNotifications()
        await userEvent.click(
            screen.getByRole('button', { name: 'Bu sayfayı okundu yap' })
        )

        await waitFor(() => {
            expect(
                screen.queryByRole('link', {
                    name: 'Bildirimler, 30 okunmamış',
                })
            ).toBeNull()
        })
    })

    it('deletes one notification and clears all after a confirmation', async () => {
        await openNotifications()
        await userEvent.click(
            screen.getAllByRole('button', { name: 'Bildirimi sil' })[0] ??
                document.body
        )
        await userEvent.click(
            screen.getByRole('button', { name: 'Tümünü sil' })
        )
        const dialog = within(await screen.findByRole('alertdialog'))
        await userEvent.click(
            dialog.getByRole('button', { name: 'Tümünü sil' })
        )

        expect(await screen.findByText('Bildirimin yok')).toBeTruthy()
    })

    it('saves the communication preferences', async () => {
        app.mock.state.signedIn = true
        app.open('/profile')
        const sms = await screen.findByRole('switch', {
            name: 'SMS ile bilgilendirme',
        })
        await userEvent.click(sms)

        expect(await screen.findByText('Tercihin kaydedildi.')).toBeTruthy()
        expect(app.mock.state.communication).toEqual({ email: true, sms: true })
    })
})

describe('notification click-through', () => {
    const app = useMockedApp()

    it('opens the feedback of a feedback notification and marks it read', async () => {
        app.mock.state.signedIn = true
        app.mock.state.notifications = [
            {
                content: 'Geri bildirimin cevaplandı.',
                createDate: '2026-11-29T10:00:00Z',
                date: '2026-11-29T10:00:00Z',
                entityId: 'f2000000-0000-4000-8000-000000000001',
                id: 'b3000000-0000-4000-8000-000000000001',
                isRead: false,
                status: 0,
                title: 'Geri bildirim',
                type: 5,
            },
        ]
        app.open('/notifications')

        await userEvent.click(await screen.findByRole('link', { name: 'Aç' }))

        await screen.findByText('Geri bildirimin için teşekkürler.')
        expect(app.mock.state.notifications[0]?.isRead).toBe(true)
    })
})
