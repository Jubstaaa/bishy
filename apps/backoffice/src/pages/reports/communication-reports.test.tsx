import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { axe } from 'vitest-axe'

import { useMockedApp } from '@/testing'

const WAIT = { timeout: 5000 }

describe('event reports and communication logs', () => {
    const app = useMockedApp()

    it('opens an event report row in a dialog with the fields of its type', async () => {
        app.mock.state.signedIn = true
        app.open('/customer-event-reports')
        const row = await screen.findByRole('row', { name: /Mehmet/ }, WAIT)
        expect((await axe(document.body)).violations).toEqual([])

        await userEvent.click(
            within(row).getByRole('button', { name: /Mehmet/ })
        )

        const dialog = await screen.findByRole('dialog', {
            name: 'Olay ayrıntısı',
        })
        expect(within(dialog).getByText('Arkadaşa transfer')).toBeTruthy()
        expect(within(dialog).getByText('Mobil')).toBeTruthy()
    })

    it('lists sms logs and opens the message', async () => {
        app.mock.state.signedIn = true
        app.open('/sms-logs')

        await userEvent.click(
            await screen.findByRole('button', { name: /Mehmet Yılmaz/ }, WAIT)
        )

        const dialog = await screen.findByRole(
            'dialog',
            { name: 'SMS ayrıntısı' },
            WAIT
        )
        expect(
            within(dialog).getByText('Hesabınıza giriş yapıldı.')
        ).toBeTruthy()
    })

    it('downloads the notification logs as Notifications.xlsx', async () => {
        const names: string[] = []
        vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(
            function click(this: HTMLAnchorElement) {
                names.push(this.download)
            }
        )
        app.mock.state.signedIn = true
        app.open('/notification-logs')
        await screen.findByText('Yeni kampanya seni bekliyor.', {}, WAIT)

        await userEvent.click(
            screen.getByRole('button', { name: 'Excel indir' })
        )

        await waitFor(() => {
            expect(names).toEqual(['Notifications.xlsx'])
        })
    })
})
