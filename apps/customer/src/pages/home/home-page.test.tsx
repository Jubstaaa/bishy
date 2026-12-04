import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { describe, expect, it } from 'vitest'

import { API_URL, useMockedApp } from '@/testing'

describe('home', () => {
    const app = useMockedApp()

    it('shows the balance, the cashback summary, the cards and the latest transactions', async () => {
        app.mock.state.signedIn = true
        app.open('/')

        const balance = await screen.findByRole('region', {
            name: 'Toplam bakiye',
        })
        expect(within(balance).getByText('₺24.580,75')).toBeTruthy()
        expect(within(balance).getByText('Bishy Puan 1.840,00 P')).toBeTruthy()
        expect(await screen.findByText('₺86,40')).toBeTruthy()
        expect(screen.getByText('120 P')).toBeTruthy()
        expect(screen.getByText('3')).toBeTruthy()
        expect(
            screen.getByRole('link', { name: /Bishy Sanal Kart/ })
        ).toBeTruthy()
        expect(screen.getByText('•••• 1234')).toBeTruthy()
        expect(screen.getByText('Kahve Dünyası')).toBeTruthy()
        expect(screen.getByText('-₺145,50')).toBeTruthy()
        expect(screen.getByText('+₺32.000,00')).toBeTruthy()
    })

    it('shows a skeleton while the accounts load', async () => {
        app.mock.state.signedIn = true
        app.open('/')

        expect(await screen.findByText('Merhaba, Elif')).toBeTruthy()
        expect(document.querySelector('[aria-busy="true"]')).toBeTruthy()
        await screen.findByText('₺24.580,75')
    })

    it('says so and offers a retry when the accounts cannot be loaded', async () => {
        app.mock.state.signedIn = true
        app.server.use(
            http.get(
                `${API_URL}/Customer/Accounts`,
                () => new HttpResponse(null, { status: 500 })
            )
        )
        app.open('/')

        expect((await screen.findAllByRole('alert')).length).toBeGreaterThan(0)
        expect(
            screen.getAllByRole('button', { name: 'Tekrar dene' }).length
        ).toBeGreaterThan(0)
    })

    it('says so when the customer has no card yet', async () => {
        app.mock.state.signedIn = true
        app.server.use(
            http.get(`${API_URL}/Customer/Cards`, () =>
                HttpResponse.json({
                    hasNextPage: false,
                    itemCount: 0,
                    items: [],
                    maxPageCount: 0,
                    pageIndex: 1,
                })
            )
        )
        app.open('/')

        expect(await screen.findByText('Henüz kartın yok')).toBeTruthy()
    })

    it('navigates with the bottom navigation', async () => {
        app.mock.state.signedIn = true
        app.open('/')
        const nav = await screen.findByRole('navigation', {
            name: 'Alt gezinme',
        })
        await userEvent.click(within(nav).getByRole('link', { name: 'Profil' }))

        expect(
            await screen.findByRole('heading', { name: 'Profil' })
        ).toBeTruthy()
        expect(
            within(nav)
                .getByRole('link', { name: 'Profil' })
                .getAttribute('aria-current')
        ).toBe('page')
    })

    it('says so when the page does not exist', async () => {
        app.mock.state.signedIn = true
        app.open('/missing')

        expect(await screen.findByText('Sayfa bulunamadı')).toBeTruthy()
    })
})
