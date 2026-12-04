import { accountsWithGold } from '@bishy/mocks'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'

import { API_URL, useMockedApp } from '@/testing'

describe('precious metals', () => {
    const app = useMockedApp()

    function withGold() {
        app.server.use(
            http.get(`${API_URL}/Customer/Accounts`, () =>
                HttpResponse.json(accountsWithGold)
            )
        )
        app.mock.state.signedIn = true
    }

    async function reachReview(path: string) {
        app.open(path)
        await userEvent.click(
            await screen.findByRole('button', { name: 'Altın' })
        )
        await userEvent.type(await screen.findByLabelText('Tutar'), '300')
        await userEvent.click(screen.getByRole('button', { name: 'Devam' }))
        await screen.findByText('Maden miktarı')
    }

    it('shows the rate and buys after the agreement is accepted', async () => {
        withGold()
        app.open('/metals/buy')
        await userEvent.click(
            await screen.findByRole('button', { name: 'Altın' })
        )
        expect(await screen.findByText(/Anlık kur/u)).toBeTruthy()
        await userEvent.type(await screen.findByLabelText('Tutar'), '300')
        await userEvent.click(screen.getByRole('button', { name: 'Devam' }))
        await screen.findByText('Maden miktarı')

        await userEvent.click(
            screen.getByRole('button', { name: 'Onayla ve al' })
        )
        expect(
            await screen.findByText('Devam etmek için sözleşmeyi onayla.')
        ).toBeTruthy()
        await userEvent.click(screen.getByRole('checkbox'))
        await userEvent.click(
            screen.getByRole('button', { name: 'Onayla ve al' })
        )

        expect(await screen.findByText('İşleminiz gerçekleşti.')).toBeTruthy()
        expect((await axe(document.body)).violations).toEqual([])
    })

    it('sells without an agreement', async () => {
        withGold()
        await reachReview('/metals/sell')
        await userEvent.click(
            screen.getByRole('button', { name: 'Onayla ve sat' })
        )

        expect(await screen.findByText('İşleminiz gerçekleşti.')).toBeTruthy()
    })

    it('hides the metal entries without a metal account', async () => {
        app.mock.state.signedIn = true
        app.open('/transfers')
        await screen.findByText('Para gönder')

        expect(screen.queryByText('Kıymetli maden al')).toBeNull()
    })

    it('shows the metal entries with a metal account', async () => {
        withGold()
        app.open('/transfers')

        expect(await screen.findByText('Kıymetli maden al')).toBeTruthy()
    })
})
