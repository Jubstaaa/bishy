import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'

import { API_URL, useMockedApp } from '@/testing'

describe('withdraw and deposit', () => {
    const app = useMockedApp()

    async function reachReview(amount: string) {
        app.mock.state.signedIn = true
        app.open('/withdraw')
        await userEvent.click(
            await screen.findByRole('button', { name: /Garanti BBVA/u })
        )
        await userEvent.type(await screen.findByLabelText('Tutar'), amount)
        await userEvent.click(screen.getByRole('button', { name: 'Devam' }))
        await screen.findByText('Toplam')
    }

    it('shows the fee and total, then withdraws once', async () => {
        let completed = 0
        app.server.use(
            http.put(`${API_URL}/Customer/Transfers/Withdraw/Complete`, () => {
                completed += 1
                return HttpResponse.json({})
            })
        )
        await reachReview('100')

        expect(screen.getByText('₺5,00')).toBeTruthy()
        expect(screen.getByText('₺105,00')).toBeTruthy()
        expect(screen.queryByLabelText('Not (isteğe bağlı)')).toBeNull()
        await userEvent.dblClick(
            screen.getByRole('button', { name: 'Onayla ve çek' })
        )

        expect(
            await screen.findByText('Para çekme talebin alındı.')
        ).toBeTruthy()
        expect(completed).toBe(1)
    })

    it('says so when the user has no bank account', async () => {
        app.server.use(
            http.get(`${API_URL}/Customer/BankAccounts`, () =>
                HttpResponse.json({
                    hasNextPage: false,
                    itemCount: 0,
                    items: [],
                    maxPageCount: 0,
                    pageIndex: 1,
                })
            )
        )
        app.mock.state.signedIn = true
        app.open('/withdraw')

        expect(
            await screen.findByText('Kayıtlı banka hesabın yok')
        ).toBeTruthy()
    })

    it('shows the bank accounts to deposit to', async () => {
        app.mock.state.signedIn = true
        app.open('/deposit/transfer')

        expect(
            await screen.findByText('TR120006200000012345678901')
        ).toBeTruthy()
        expect((await axe(document.body)).violations).toEqual([])
    })
})
