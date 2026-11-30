import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { describe, expect, it } from 'vitest'

import { API_URL, useMockedApp } from '@/testing'

describe('customer list', () => {
    const app = useMockedApp()

    it('shows the first page from the API', async () => {
        app.mock.state.signedIn = true
        app.open('/customers')
        expect(await screen.findByText('musteri0@bishy.example')).toBeTruthy()
        expect(screen.getByText('45 kayıttan 1-20')).toBeTruthy()
    })

    it('goes to the next page on the server', async () => {
        app.mock.state.signedIn = true
        app.open('/customers')
        await screen.findByText('musteri0@bishy.example')

        await userEvent.click(screen.getByRole('button', { name: 'Sonraki' }))

        expect(await screen.findByText('musteri20@bishy.example')).toBeTruthy()
        expect(screen.getByText('45 kayıttan 21-40')).toBeTruthy()
    })

    it('filters by name on the server', async () => {
        app.mock.state.signedIn = true
        app.open('/customers')
        await screen.findByText('musteri0@bishy.example')

        await userEvent.type(
            screen.getByRole('searchbox', { name: 'Ad soyad' }),
            'zeynep{Enter}'
        )

        expect(await screen.findByText('6 kayıttan 1-6')).toBeTruthy()
        expect(screen.queryByText('musteri0@bishy.example')).toBeNull()
    })

    it('filters by identity number and account code on the server', async () => {
        const queries: URLSearchParams[] = []
        app.server.use(
            http.get(`${API_URL}/Employee/Customers`, ({ request }) => {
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
        app.open('/customers')
        await screen.findByText('Kayıt bulunamadı')

        await userEvent.type(
            screen.getByRole('searchbox', { name: 'Kimlik numarası' }),
            '10000000001{Enter}'
        )
        await userEvent.type(
            screen.getByRole('searchbox', { name: 'Hesap kodu' }),
            '1000000001{Enter}'
        )

        await screen.findByText('Kayıt bulunamadı')
        const last = queries.at(-1)
        expect(last?.get('IdentityNumberQuery')).toBe('10000000001')
        expect(last?.get('AccountCodeQuery')).toBe('1000000001')
    })

    it('sorts by the registration date through the API', async () => {
        const queries: URLSearchParams[] = []
        app.server.use(
            http.get(`${API_URL}/Employee/Customers`, ({ request }) => {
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
        app.open('/customers')
        await screen.findByText('Kayıt bulunamadı')

        await userEvent.click(
            screen.getByRole('columnheader', { name: /Kayıt tarihi/ })
        )

        await screen.findByText('Kayıt bulunamadı')
        const sorted = queries.find(query => query.get('SortBy'))
        expect(sorted?.get('SortBy')).toBe('CreateDate')
        expect(sorted?.get('IsDescending')).toBe('false')
    })
})
