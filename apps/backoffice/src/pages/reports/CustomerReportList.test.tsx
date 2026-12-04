import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { axe } from 'vitest-axe'

import { API_URL, useMockedApp } from '@/testing'

const EMPTY_PAGE = {
    hasNextPage: false,
    itemCount: 0,
    items: [],
    maxPageCount: 0,
    pageIndex: 1,
}

describe('customer reports', () => {
    const app = useMockedApp()

    beforeEach(() => {
        app.server.use(
            http.get(`${API_URL}/Employee/Cashbacks`, () =>
                HttpResponse.json(EMPTY_PAGE)
            )
        )
        app.mock.state.signedIn = true
    })

    it('opens with the filters collapsed and links rows to the customer', async () => {
        app.open('/customer-reports')

        await screen.findByText('musteri0@bishy.example')

        expect(
            screen
                .getByRole('button', { name: 'Filtreler' })
                .getAttribute('aria-expanded')
        ).toBe('false')
        expect((await axe(document.body)).violations).toEqual([])

        await userEvent.click(screen.getAllByText('Mehmet Yılmaz')[0]!)

        await waitFor(() => {
            expect(window.location.pathname).toBe(
                '/customers/show/c0000000-0000-4000-8000-000000000000'
            )
        })
    })

    it('sends the chosen ranges and yes or no answers to the API', async () => {
        const queries: URLSearchParams[] = []
        app.server.use(
            http.get(`${API_URL}/Employee/Reports/Customer`, ({ request }) => {
                queries.push(new URL(request.url).searchParams)
                return HttpResponse.json(EMPTY_PAGE)
            })
        )
        app.open('/customer-reports')
        await userEvent.click(
            await screen.findByRole('button', { name: 'Filtreler' })
        )

        await userEvent.type(screen.getByLabelText('En az bakiye'), '25{Enter}')
        await userEvent.click(screen.getByRole('combobox', { name: /Kart$/ }))
        await userEvent.click(screen.getByRole('option', { name: 'Evet' }))

        await waitFor(() => {
            const last = queries.at(-1)
            expect(last?.get('MinAccountBalance')).toBe('25')
            expect(last?.get('HasCard')).toBe('true')
        })
    })

    it('downloads the report with the current filters under the old file name', async () => {
        const downloads: URLSearchParams[] = []
        app.server.use(
            http.get(
                `${API_URL}/Employee/Reports/Customer/Download`,
                ({ request }) => {
                    downloads.push(new URL(request.url).searchParams)
                    return new HttpResponse(new Blob(['x']), {
                        headers: { 'Content-Type': 'application/octet-stream' },
                    })
                }
            )
        )
        const names: string[] = []
        vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(
            function click(this: HTMLAnchorElement) {
                names.push(this.download)
            }
        )
        app.open('/customer-reports')
        await screen.findByText('musteri0@bishy.example')

        await userEvent.click(
            screen.getByRole('button', { name: 'Excel indir' })
        )

        await waitFor(() => {
            expect(names).toEqual(['CustomerReport.xlsx'])
        })
        expect(downloads).toHaveLength(1)
        expect(downloads[0]?.has('PageIndex')).toBe(false)
    })

    it('says so when the download fails', async () => {
        app.server.use(
            http.get(
                `${API_URL}/Employee/Reports/Customer/Download`,
                () => new HttpResponse(null, { status: 500 })
            )
        )
        app.open('/customer-reports')
        await screen.findByText('musteri0@bishy.example')

        await userEvent.click(
            screen.getByRole('button', { name: 'Excel indir' })
        )

        expect(await screen.findByRole('alert')).toBeTruthy()
    })
})
