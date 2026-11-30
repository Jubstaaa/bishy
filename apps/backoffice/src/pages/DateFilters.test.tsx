import { fireEvent, screen, waitFor } from '@testing-library/react'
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
        const from = await screen.findByLabelText('Başlangıç tarihi')

        fireEvent.change(from, { target: { value: '2026-06-01' } })
        fireEvent.change(screen.getByLabelText('Bitiş tarihi'), {
            target: { value: '2026-06-30' },
        })

        await waitFor(() => {
            const last = queries.at(-1)
            expect(last?.get('StartCreateDate')).toBe(
                new Date('2026-06-01T00:00:00.000').toISOString()
            )
            expect(last?.get('EndCreateDate')).toBe(
                new Date('2026-06-30T23:59:59.999').toISOString()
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
