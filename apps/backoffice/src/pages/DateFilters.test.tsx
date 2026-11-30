import { pickDate } from '@bishy/dashboard/testing'
import { screen, waitFor } from '@testing-library/react'
import { http, HttpResponse } from 'msw'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'

import { API_URL, useMockedApp } from '@/testing'

describe('date range filters', () => {
    const app = useMockedApp()

    it('sends the chosen days as the start and the end of the day', async () => {
        const queries: URLSearchParams[] = []
        app.server.use(
            http.get(`${API_URL}/Employee/Feedbacks`, ({ request }) => {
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
        app.open('/feedbacks')
        await screen.findByRole('button', { name: /Başlangıç tarihi/ })
        const today = new Date()
        const startDay = new Date(today.getFullYear(), today.getMonth(), 1)
        const endDay = new Date(today.getFullYear(), today.getMonth(), 28)

        await pickDate('Başlangıç tarihi', startDay)
        await pickDate('Bitiş tarihi', endDay)

        await waitFor(() => {
            const last = queries.at(-1)
            expect(last?.get('StartCreateDate')).toBe(
                new Date(
                    startDay.getFullYear(),
                    startDay.getMonth(),
                    1
                ).toISOString()
            )
            expect(last?.get('EndCreateDate')).toBe(
                new Date(
                    endDay.getFullYear(),
                    endDay.getMonth(),
                    28,
                    23,
                    59,
                    59,
                    999
                ).toISOString()
            )
        })
        expect((await axe(document.body)).violations).toEqual([])
    })

    it('keeps the filter-only columns out of the table', async () => {
        app.mock.state.signedIn = true
        app.open('/contacts')
        await screen.findByText('Burak Şahin')

        expect(
            screen.queryByRole('columnheader', { name: 'Başlangıç tarihi' })
        ).toBeNull()
        expect(
            screen.queryByRole('menuitemcheckbox', {
                name: 'Başlangıç tarihi',
            })
        ).toBeNull()
    })
})
