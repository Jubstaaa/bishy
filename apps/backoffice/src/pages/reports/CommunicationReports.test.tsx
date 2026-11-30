import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { describe, expect, it, vi } from 'vitest'
import { axe } from 'vitest-axe'

import { API_URL, useMockedApp } from '@/testing'

describe('event reports and communication logs', () => {
    const app = useMockedApp()

    it('opens an event report row in a dialog with the fields of its type', async () => {
        app.mock.state.signedIn = true
        app.open('/customer-event-reports')

        await userEvent.click(
            await screen.findByRole('button', { name: 'Mehmet' })
        )

        const dialog = await screen.findByRole('dialog', {
            name: 'Olay ayrıntısı',
        })
        expect(within(dialog).getByText('Arkadaşa transfer')).toBeTruthy()
        expect(within(dialog).getByText('Mobil')).toBeTruthy()
        expect((await axe(document.body)).violations).toEqual([])
    })

    it('lists sms logs, filters by content and opens the message', async () => {
        const queries: URLSearchParams[] = []
        app.server.use(
            http.get(`${API_URL}/Employee/Sms`, ({ request }) => {
                queries.push(new URL(request.url).searchParams)
                return HttpResponse.json({
                    hasNextPage: false,
                    itemCount: 1,
                    items: [
                        {
                            content: 'Merhaba',
                            createDate: '2026-06-01T10:00:00Z',
                            email: 'a@b.c',
                            id: '1',
                            name: 'Ayşe',
                            phone: '5551112233',
                            status: 0,
                            surname: 'Demir',
                        },
                    ],
                    maxPageCount: 1,
                    pageIndex: 1,
                })
            })
        )
        app.mock.state.signedIn = true
        app.open('/sms-logs')
        await userEvent.click(
            await screen.findByRole('button', { name: 'Filtreler' })
        )

        await userEvent.type(
            screen.getByRole('searchbox', { name: 'İçerik' }),
            'Merhaba{Enter}'
        )
        await userEvent.click(
            await screen.findByRole('button', { name: 'Ayşe Demir' })
        )

        await waitFor(() => {
            expect(queries.at(-1)?.get('ContentQuery')).toBe('Merhaba')
        })
        expect(
            await screen.findByRole('dialog', { name: 'SMS ayrıntısı' })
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
        await screen.findByText('Hareket 1')

        await userEvent.click(
            screen.getByRole('button', { name: 'Excel indir' })
        )

        await waitFor(() => {
            expect(names).toEqual(['Notifications.xlsx'])
        })
        expect((await axe(document.body)).violations).toEqual([])
    })
})
