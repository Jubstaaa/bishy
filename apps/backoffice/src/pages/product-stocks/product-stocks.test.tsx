import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'

import { API_URL, useMockedApp } from '@/testing'

const PRODUCT_ID = '9a000000-0000-4000-8000-000000000001'

describe('product stocks', () => {
    const app = useMockedApp()

    it('lists stocks without axe violations', async () => {
        app.mock.state.signedIn = true
        app.open('/product-stocks')
        expect(await screen.findByText('BISHY-500-AAAA')).toBeTruthy()
        expect(screen.getByText('BISHY-500-BBBB')).toBeTruthy()
        expect((await axe(document.body)).violations).toEqual([])
    })

    it('creates the asked number of empty stocks for a product', async () => {
        let body: { amount?: number; productId?: string } = {}
        app.server.use(
            http.post(
                `${API_URL}/Employee/ProductStocks`,
                async ({ request }) => {
                    body = (await request.json()) as typeof body
                    return new HttpResponse(null, { status: 204 })
                }
            )
        )
        app.mock.state.signedIn = true
        app.open('/product-stocks/create')
        await userEvent.click(
            await screen.findByRole('combobox', { name: /Ürün/ })
        )
        await userEvent.click(
            await screen.findByRole('option', { name: 'Hediye kartı 500 TL' })
        )
        const amount = screen.getByLabelText('Adet')
        await userEvent.clear(amount)
        await userEvent.type(amount, '3')
        await userEvent.click(screen.getByRole('button', { name: 'Kaydet' }))

        await expect.poll(() => body.amount).toBe(3)
        expect(body.productId).toBe(PRODUCT_ID)
    })

    it('clears unsold stocks only after a product or code is given', async () => {
        const sent: { query?: URLSearchParams } = {}
        app.server.use(
            http.delete(
                `${API_URL}/Employee/ProductStocks/Product`,
                ({ request }) => {
                    sent.query = new URL(request.url).searchParams
                    return new HttpResponse(null, { status: 204 })
                }
            )
        )
        app.mock.state.signedIn = true
        app.open('/product-stocks')
        await userEvent.click(
            await screen.findByRole('button', { name: 'Stokları temizle' })
        )
        const dialog = await screen.findByRole('dialog', {
            name: 'Ürün stoklarını temizle',
        })
        expect((await axe(dialog)).violations).toEqual([])
        const submit = within(dialog).getByRole('button', {
            name: 'Stokları temizle',
        })
        await userEvent.click(submit)
        expect(
            await within(dialog).findByText('Bir ürün seç ya da ürün kodu yaz.')
        ).toBeTruthy()
        expect(sent.query).toBeUndefined()

        await userEvent.type(
            within(dialog).getByLabelText('Ürün kodu'),
            'GIFT-500'
        )
        await userEvent.click(submit)

        await expect.poll(() => sent.query?.get('CodeQuery')).toBe('GIFT-500')
        expect(sent.query?.has('ProductId')).toBe(false)
    })

    it('tells that a file which is not a spreadsheet cannot be read', async () => {
        app.mock.state.signedIn = true
        app.open('/product-stocks')
        await userEvent.click(
            await screen.findByRole('button', { name: 'Excel ile yükle' })
        )
        const dialog = await screen.findByRole('dialog', {
            name: 'Excel ile ürün stoğu yükle',
        })
        expect((await axe(dialog)).violations).toEqual([])
        await userEvent.upload(
            within(dialog).getByLabelText('Excel dosyası', {
                selector: 'input',
            }),
            new File(['bishy'], 'stocks.xlsx', {
                type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
            })
        )

        expect(
            (await within(dialog).findByRole('alert')).textContent
        ).toContain('Dosya okunamadı')
        expect(
            within(dialog).getByRole('button', { name: 'İçe aktar' })
        ).toHaveProperty('disabled', true)
    })
})
