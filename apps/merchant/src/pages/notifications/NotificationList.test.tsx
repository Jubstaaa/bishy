import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { describe, expect, it } from 'vitest'

import { API_URL, useMockedApp } from '@/testing'

const FIRST = 'Kahve Dünyası kampanyan yayına alındı. (1)'

describe('notification list', () => {
    const app = useMockedApp()

    async function openList() {
        app.mock.state.signedIn = true
        app.open('/notifications')
        await screen.findByText(FIRST)
    }

    it('shows the first page from the API', async () => {
        await openList()
        expect(screen.getByText('45 kayıttan 1-20')).toBeTruthy()
    })

    it('goes to the next page on the server', async () => {
        await openList()
        await userEvent.click(screen.getByRole('button', { name: 'Sonraki' }))

        expect(await screen.findByText('45 kayıttan 21-40')).toBeTruthy()
        expect(screen.getByText(/\(21\)$/)).toBeTruthy()
    })

    it('filters by title and content on the server', async () => {
        await openList()
        await userEvent.type(
            screen.getByRole('searchbox', { name: 'Başlık' }),
            'ödeme{Enter}'
        )

        expect(await screen.findByText('15 kayıttan 1-15')).toBeTruthy()
        await userEvent.type(
            screen.getByRole('searchbox', { name: 'İçerik' }),
            '(5){Enter}'
        )
        expect(await screen.findByText('1 kayıttan 1-1')).toBeTruthy()
    })

    it('sends the sort order of the date column to the API', async () => {
        const queries: URLSearchParams[] = []
        app.server.use(
            http.get(`${API_URL}/Common/Notifications`, ({ request }) => {
                queries.push(new URL(request.url).searchParams)
                return HttpResponse.json({
                    hasNextPage: false,
                    itemCount: 0,
                    items: [],
                    maxPageCount: 0,
                    pageIndex: 1,
                })
            })
        )
        app.mock.state.signedIn = true
        app.open('/notifications')
        await screen.findByText('Kayıt bulunamadı')

        await userEvent.click(
            screen.getByRole('columnheader', { name: 'Tarih' })
        )

        await waitFor(() => {
            expect(queries.at(-1)?.get('SortBy')).toBe('CreateDate')
        })
        expect(queries.at(-1)?.get('IsDescending')).toBe('false')
        expect(queries.at(-1)?.get('PageSize')).toBe('20')
    })

    it('marks one notification as read', async () => {
        let body: unknown
        app.server.use(
            http.put(
                `${API_URL}/Common/Notifications/UpdateAsRead`,
                async ({ request }) => {
                    body = await request.json()
                    return HttpResponse.json({})
                }
            )
        )
        await openList()
        const row = screen
            .getByText('Yüklediğin ödeme dosyası başarıyla işlendi. (2)')
            .closest('tr')
        await userEvent.click(
            within(row as HTMLElement).getByRole('button', {
                name: 'Okundu say',
            })
        )

        await waitFor(() => {
            expect(body).toEqual(['b2000000-0000-4000-8000-000000000001'])
        })
    })

    it('marks every unread notification of the page as read', async () => {
        await openList()
        await userEvent.click(
            screen.getByRole('button', { name: 'Sayfadakileri okundu say' })
        )

        await waitFor(() => {
            expect(
                app.mock.state.notifications
                    .slice(0, 20)
                    .every(item => item.isRead)
            ).toBe(true)
        })
        expect(app.mock.state.notifications[20]?.isRead).toBe(false)
    })

    it('deletes a notification after the confirmation', async () => {
        await openList()
        const row = screen.getByText(FIRST).closest('tr')
        await userEvent.click(
            within(row as HTMLElement).getByRole('button', { name: 'Sil' })
        )
        const dialog = await screen.findByRole('alertdialog', {
            name: 'Kaydı silmek istiyor musun?',
        })
        await userEvent.click(
            within(dialog).getByRole('button', { name: 'Sil' })
        )

        await waitFor(() => {
            expect(screen.queryByText(FIRST)).toBeNull()
        })
        expect(app.mock.state.notifications).toHaveLength(44)
    })

    it('deletes every notification after the confirmation', async () => {
        await openList()
        await userEvent.click(
            screen.getByRole('button', { name: 'Tümünü sil' })
        )
        const dialog = await screen.findByRole('alertdialog', {
            name: 'Tüm bildirimler silinsin mi?',
        })
        await userEvent.click(
            within(dialog).getByRole('button', { name: 'Tümünü sil' })
        )

        expect(await screen.findByText('Kayıt bulunamadı')).toBeTruthy()
        expect(app.mock.state.notifications).toHaveLength(0)
    })
})
