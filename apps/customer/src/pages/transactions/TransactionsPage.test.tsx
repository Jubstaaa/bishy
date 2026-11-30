import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { describe, expect, it } from 'vitest'

import { API_URL, useMockedApp } from '@/testing'

describe('transactions', () => {
    const app = useMockedApp()

    function requests() {
        const urls: URL[] = []
        app.server.events.on('request:start', ({ request }) => {
            const url = new URL(request.url)
            if (url.pathname === '/Customer/Transactions') urls.push(url)
        })
        return urls
    }

    it('lists the first page of the default account from the server', async () => {
        const urls = requests()
        app.mock.state.signedIn = true
        app.open('/transactions')

        const list = await screen.findByRole('list', { name: 'İşlemler' })
        expect(within(list).getAllByRole('listitem')).toHaveLength(20)
        expect(urls[0]?.searchParams.get('AccountId')).toBe(
            'a1000000-0000-4000-8000-000000000001'
        )
        expect(urls[0]?.searchParams.get('PageIndex')).toBe('1')
        expect(urls[0]?.searchParams.get('PageSize')).toBe('20')
        expect(screen.getByText('Sayfa 1 / 2')).toBeTruthy()
    })

    it('goes to the next page on the server', async () => {
        const urls = requests()
        app.mock.state.signedIn = true
        app.open('/transactions')
        await screen.findByRole('list', { name: 'İşlemler' })
        await userEvent.click(screen.getByRole('button', { name: /Sonraki/ }))

        expect(await screen.findByText('Sayfa 2 / 2')).toBeTruthy()
        expect(
            within(screen.getByRole('list', { name: 'İşlemler' })).getAllByRole(
                'listitem'
            )
        ).toHaveLength(17)
        expect(urls.at(-1)?.searchParams.get('PageIndex')).toBe('2')
    })

    it('filters by search text on the server', async () => {
        const urls = requests()
        app.mock.state.signedIn = true
        app.open('/transactions')
        await screen.findByRole('list', { name: 'İşlemler' })
        await userEvent.type(
            screen.getByRole('searchbox', { name: 'Ara' }),
            'Migros{Enter}'
        )

        await screen.findAllByText('Migros')
        const list = screen.getByRole('list', { name: 'İşlemler' })
        expect(within(list).getAllByRole('listitem')).toHaveLength(5)
        expect(urls.at(-1)?.searchParams.get('SearchQuery')).toBe('Migros')
        expect(urls.at(-1)?.searchParams.get('PageIndex')).toBe('1')
    })

    it('filters by date range on the server', async () => {
        const urls = requests()
        app.mock.state.signedIn = true
        app.open('/transactions')
        await screen.findByRole('list', { name: 'İşlemler' })
        await userEvent.type(
            screen.getByLabelText('Başlangıç tarihi'),
            '2026-11-25'
        )

        await screen.findByText('Sayfa 1 / 1')
        const list = screen.getByRole('list', { name: 'İşlemler' })
        expect(within(list).getAllByRole('listitem')).toHaveLength(4)
        expect(urls.at(-1)?.searchParams.get('StartDate')).toMatch(/^2026-11-2/)
    })

    it('filters by type and direction on the server', async () => {
        const urls = requests()
        app.mock.state.signedIn = true
        app.open('/transactions')
        await screen.findByRole('list', { name: 'İşlemler' })
        await userEvent.click(
            screen.getByRole('combobox', { name: /İşlem türü/ })
        )
        await userEvent.click(
            await screen.findByRole('option', { name: 'Para yatırma' })
        )

        await screen.findAllByText('Maaş')
        expect(urls.at(-1)?.searchParams.get('TransactionType')).toBe('4')
        expect(
            within(screen.getByRole('list', { name: 'İşlemler' })).getAllByRole(
                'listitem'
            )
        ).toHaveLength(6)

        await userEvent.click(screen.getByRole('combobox', { name: /Yön/ }))
        await userEvent.click(
            await screen.findByRole('option', { name: 'Giden' })
        )

        expect(await screen.findByText('Kayıt bulunamadı')).toBeTruthy()
        expect(urls.at(-1)?.searchParams.get('Sign')).toBe('-')
    })

    it('says so when nothing matches', async () => {
        app.mock.state.signedIn = true
        app.open('/transactions')
        await screen.findByRole('list', { name: 'İşlemler' })
        await userEvent.type(
            screen.getByRole('searchbox', { name: 'Ara' }),
            'yok böyle bir şey{Enter}'
        )

        expect(await screen.findByText('Kayıt bulunamadı')).toBeTruthy()
    })

    it('says so and offers a retry when the list cannot be loaded', async () => {
        app.mock.state.signedIn = true
        app.server.use(
            http.get(
                `${API_URL}/Customer/Transactions`,
                () => new HttpResponse(null, { status: 500 })
            )
        )
        app.open('/transactions')

        expect(await screen.findByRole('alert')).toBeTruthy()
        expect(screen.getByRole('button', { name: 'Tekrar dene' })).toBeTruthy()
    })
})
