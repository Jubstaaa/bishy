import { customerAccounts, TRANSFER_IBAN, TRANSFER_PHONE } from '@bishy/mocks'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'

import { API_URL, useMockedApp } from '@/testing'

describe('send money', () => {
    const app = useMockedApp()

    async function openSend() {
        app.mock.state.signedIn = true
        app.open('/send')
        await screen.findByLabelText('Telefon numarası')
    }

    async function lookUp(phone: string) {
        await userEvent.type(screen.getByLabelText('Telefon numarası'), phone)
        await userEvent.click(screen.getByRole('button', { name: 'Devam' }))
    }

    async function reachReview(amount: string) {
        await openSend()
        await lookUp(TRANSFER_PHONE)
        await userEvent.type(await screen.findByLabelText('Tutar'), amount)
        await userEvent.click(screen.getByRole('button', { name: 'Devam' }))
        await screen.findByText('Toplam')
    }

    it('shows recipient, amount, fee and total before anything is sent', async () => {
        await reachReview('100,50')

        expect(screen.getByText('Ayşe Demir')).toBeTruthy()
        expect(screen.getByText('₺100,50')).toBeTruthy()
        expect(screen.getByText('₺1,01')).toBeTruthy()
        expect(screen.getByText('₺101,51')).toBeTruthy()
        expect((await axe(document.body)).violations).toEqual([])
    })

    it('completes once, however often the button is clicked', async () => {
        let completed = 0
        app.server.use(
            http.put(`${API_URL}/Customer/Transfers/Complete`, async () => {
                completed += 1
                await new Promise(resolve => setTimeout(resolve, 50))
                return HttpResponse.json({})
            })
        )
        let balanceReads = 0
        app.server.use(
            http.get(`${API_URL}/Customer/Accounts`, () => {
                balanceReads += 1
                return HttpResponse.json(customerAccounts)
            })
        )
        await reachReview('10')
        const readsBefore = balanceReads
        const confirm = screen.getByRole('button', {
            name: 'Onayla ve gönder',
        })
        await userEvent.dblClick(confirm)

        expect(await screen.findByText('Paran gönderildi.')).toBeTruthy()
        expect(completed).toBe(1)
        const home = await screen.findAllByRole('link', { name: 'Ana sayfa' })
        await userEvent.click(home.at(-1) ?? document.body)
        await screen.findByText('Hızlı işlemler')
        expect(balanceReads).toBeGreaterThan(readsBefore)
    })

    it('says so when the recipient does not exist', async () => {
        await openSend()
        await lookUp('5550000000')

        expect(await screen.findByText('Alıcı bulunamadı.')).toBeTruthy()
    })

    it('rejects an invalid IBAN before calling the API', async () => {
        let called = false
        app.server.use(
            http.post(`${API_URL}/Customer/Transfers`, () => {
                called = true
                return HttpResponse.json({})
            })
        )
        await openSend()
        await userEvent.click(
            screen.getByRole('button', { name: /Alıcıyı nasıl bulalım/ })
        )
        await userEvent.click(
            await screen.findByRole('option', { name: 'IBAN' })
        )
        await userEvent.type(
            screen.getByRole('textbox', { name: 'IBAN' }),
            'TR000000'
        )
        await userEvent.click(screen.getByRole('button', { name: 'Devam' }))

        expect(await screen.findByText('Geçerli bir IBAN gir.')).toBeTruthy()
        expect(
            await screen.findByText('Hesap sahibinin adını yaz.')
        ).toBeTruthy()
        expect(called).toBe(false)
    })

    it('looks the recipient up by a valid IBAN and holder name', async () => {
        await openSend()
        await userEvent.click(
            screen.getByRole('button', { name: /Alıcıyı nasıl bulalım/ })
        )
        await userEvent.click(
            await screen.findByRole('option', { name: 'IBAN' })
        )
        await userEvent.type(
            screen.getByRole('textbox', { name: 'IBAN' }),
            TRANSFER_IBAN
        )
        await userEvent.type(
            screen.getByLabelText('Hesap sahibinin adı soyadı'),
            'Ayşe Demir'
        )
        await userEvent.click(screen.getByRole('button', { name: 'Devam' }))

        expect(await screen.findByLabelText('Tutar')).toBeTruthy()
    })

    it('shows the API error on the amount step and sends nothing', async () => {
        let completed = false
        app.server.use(
            http.put(`${API_URL}/Customer/Transfers/Complete`, () => {
                completed = true
                return HttpResponse.json({})
            })
        )
        await openSend()
        await lookUp(TRANSFER_PHONE)
        await userEvent.type(await screen.findByLabelText('Tutar'), '99999')
        await userEvent.click(screen.getByRole('button', { name: 'Devam' }))

        expect(await screen.findByText('Yetersiz bakiye.')).toBeTruthy()
        expect(completed).toBe(false)
    })

    it('cancels the transfer when the user backs out of the review', async () => {
        let cancelled = ''
        app.server.use(
            http.put(`${API_URL}/Customer/Transfers/Cancel`, ({ request }) => {
                cancelled = new URL(request.url).searchParams.get('token') ?? ''
                return HttpResponse.json({})
            })
        )
        await reachReview('10')
        await userEvent.click(screen.getByRole('button', { name: 'Vazgeç' }))

        expect(await screen.findByLabelText('Telefon numarası')).toBeTruthy()
        expect(cancelled).toBe('transfer-Ayşe-Demir')
    })

    it('rejects an amount with too many decimals', async () => {
        await openSend()
        await lookUp(TRANSFER_PHONE)
        await userEvent.type(await screen.findByLabelText('Tutar'), '1,234')
        await userEvent.click(screen.getByRole('button', { name: 'Devam' }))

        expect(
            await screen.findByText(
                'Geçerli bir tutar gir, en fazla 2 ondalık basamak.'
            )
        ).toBeTruthy()
    })
})
