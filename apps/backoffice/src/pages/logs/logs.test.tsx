import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'

import { API_URL, useMockedApp } from '@/testing'

describe('request logs', () => {
    const app = useMockedApp()

    it('lists request logs without axe violations', async () => {
        app.mock.state.signedIn = true
        app.open('/logs')
        expect(await screen.findByText('/Customer/Transfers')).toBeTruthy()
        expect(screen.getByText('/Customer/Accounts')).toBeTruthy()
        expect((await axe(document.body)).violations).toEqual([])
    })

    it.each([
        ['Yol', 'PathQuery', 'Transfers'],
        ['Cihaz', 'DeviceNameQuery', 'iPhone'],
        ['User agent', 'UserAgentQuery', 'okhttp'],
    ])('sends the %s filter to the API', async (label, key, value) => {
        const queries: URLSearchParams[] = []
        app.server.use(
            http.get(`${API_URL}/Employee/Logs`, ({ request }) => {
                queries.push(new URL(request.url).searchParams)
                return HttpResponse.json({
                    hasNextPage: false,
                    itemCount: 0,
                    items: [],
                    maxPageCount: 1,
                    pageIndex: 1,
                })
            })
        )
        app.mock.state.signedIn = true
        app.open('/logs')
        await screen.findByText('Kayıt bulunamadı')

        await userEvent.type(
            screen.getByRole('searchbox', { name: label }),
            `${value}{Enter}`
        )

        await expect.poll(() => queries.at(-1)?.get(key)).toBe(value)
    })

    it('shows the request and response bodies of a log', async () => {
        app.mock.state.signedIn = true
        app.open('/logs/show/9d000000-0000-4000-8000-000000000002')
        expect(await screen.findByText('{"error":"Unknown"}')).toBeTruthy()
        const main = screen.getByRole('main')
        expect(within(main).getByText('Hata')).toBeTruthy()
        expect(within(main).getByText('Erişim')).toBeTruthy()
        expect((await axe(document.body)).violations).toEqual([])
    })
})
