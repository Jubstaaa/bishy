import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { describe, expect, it, vi } from 'vitest'
import { axe } from 'vitest-axe'

import { API_URL, useMockedApp } from '@/testing'

const QR = 'bishy-payment-qr-code-0001'

vi.mock('@/friends/qr-scanner', () => ({
    QrScanner: ({ onDetect }: { onDetect: (value: string) => void }) => (
        <>
            <button
                onClick={() => {
                    onDetect('short')
                }}
                type="button">
                scan short
            </button>
            <button
                onClick={() => {
                    onDetect(QR)
                }}
                type="button">
                scan code
            </button>
        </>
    ),
}))

describe('pay with QR', () => {
    const app = useMockedApp()

    async function scan() {
        app.mock.state.signedIn = true
        app.open('/pay/qr')
        await userEvent.click(
            await screen.findByRole('button', { name: 'scan code' })
        )
    }

    it('has no axe violations while scanning', async () => {
        app.mock.state.signedIn = true
        app.open('/pay/qr')
        await screen.findByRole('button', { name: 'scan code' })

        expect((await axe(document.body)).violations).toEqual([])
    })

    it('ignores codes that are too short', async () => {
        app.mock.state.signedIn = true
        app.open('/pay/qr')
        await userEvent.click(
            await screen.findByRole('button', { name: 'scan short' })
        )

        expect(screen.queryByText('QR kod okundu.')).toBeNull()
    })

    it('pays only after the confirmation', async () => {
        let paid = ''
        app.server.use(
            http.put(
                `${API_URL}/Customer/Transfers/Payment/Qr`,
                ({ request }) => {
                    paid = new URL(request.url).searchParams.get('qrCode') ?? ''
                    return HttpResponse.json({})
                }
            )
        )
        await scan()
        expect(paid).toBe('')
        await userEvent.click(screen.getByRole('button', { name: 'Öde' }))
        const dialog = await screen.findByRole('alertdialog')
        await userEvent.click(
            within(dialog).getByRole('button', { name: 'Öde' })
        )

        expect(
            await screen.findByText('Ödemen başarıyla gerçekleşti.')
        ).toBeTruthy()
        expect(paid).toBe(QR)
    })

    it('shows the API error and allows scanning again', async () => {
        app.server.use(
            http.put(`${API_URL}/Customer/Transfers/Payment/Qr`, () =>
                HttpResponse.json({ message: 'Geçersiz QR.' }, { status: 400 })
            )
        )
        await scan()
        await userEvent.click(screen.getByRole('button', { name: 'Öde' }))
        const dialog = await screen.findByRole('alertdialog')
        await userEvent.click(
            within(dialog).getByRole('button', { name: 'Öde' })
        )

        expect(await screen.findByRole('alert')).toBeTruthy()
        await userEvent.click(
            screen.getByRole('button', { name: 'Tekrar tara' })
        )
        expect(
            await screen.findByRole('button', { name: 'scan code' })
        ).toBeTruthy()
    })

    it('asks for a virtual card when there is none', async () => {
        app.server.use(
            http.get(`${API_URL}/Customer/Cards`, () =>
                HttpResponse.json({
                    hasNextPage: false,
                    itemCount: 0,
                    items: [],
                    maxPageCount: 1,
                    pageIndex: 1,
                })
            )
        )
        app.mock.state.signedIn = true
        app.open('/pay/qr')

        expect(await screen.findByText('Sanal Kart Bulunamadı')).toBeTruthy()
    })
})
