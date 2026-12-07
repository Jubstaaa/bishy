import { screen } from '@testing-library/react'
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

    it('sends the path filter to the API', async () => {
        const paths: (null | string)[] = []
        app.server.use(
            http.get(`${API_URL}/Employee/Logs`, ({ request }) => {
                paths.push(new URL(request.url).searchParams.get('PathQuery'))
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
            screen.getByRole('searchbox', { name: 'Yol' }),
            'Transfers{Enter}'
        )

        await expect.poll(() => paths.at(-1)).toBe('Transfers')
    })

    it('shows the request and response bodies of a log', async () => {
        app.mock.state.signedIn = true
        app.open('/logs/show/9d000000-0000-4000-8000-000000000002')
        expect(await screen.findByText('{"error":"Unknown"}')).toBeTruthy()
        expect(screen.getByText('Hata')).toBeTruthy()
        expect(screen.getByText('Erişim')).toBeTruthy()
        expect((await axe(document.body)).violations).toEqual([])
    })
})
