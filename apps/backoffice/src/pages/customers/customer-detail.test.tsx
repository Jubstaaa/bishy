import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'

import { API_URL, useMockedApp } from '@/testing'

const CUSTOMER = 'c0000000-0000-4000-8000-000000000000'
const SHOW = `/customers/show/${CUSTOMER}`
const USER_ID = 'd0000000-0000-4000-8000-000000000000'

describe('customer detail', () => {
    const app = useMockedApp()

    it('shows the customer, the identity block and has no axe violations', async () => {
        app.mock.state.signedIn = true
        app.open(SHOW)

        expect(
            await screen.findByText('Mehmet Yılmaz | 1000000000')
        ).toBeTruthy()
        expect(screen.getByText('Kimlik bilgileri')).toBeTruthy()
        expect(screen.getByText('Caferağa')).toBeTruthy()
        expect(screen.getByText('Belirtilmedi')).toBeTruthy()
        expect((await axe(document.body)).violations).toEqual([])
    })

    it('lists the granted permissions by name', async () => {
        app.mock.state.signedIn = true
        app.open(`${SHOW}/permissions`)

        expect(await screen.findByText('Hesapları görüntüle')).toBeTruthy()
        expect(screen.getByText('Kartları görüntüle')).toBeTruthy()
        expect(screen.queryByText('Transfer yap')).toBeNull()
    })

    it('hides the tabs and actions the employee may not use', async () => {
        app.mock.state.signedIn = true
        app.mock.state.permissions = [
            'DisplayCustomer',
            'DisplayCustomerDetail',
        ]
        app.open(SHOW)

        await screen.findByText('Mehmet Yılmaz | 1000000000')
        expect(screen.getByRole('link', { name: 'Yetkiler' })).toBeTruthy()
        expect(screen.queryByRole('link', { name: 'Kartlar' })).toBeNull()
        expect(screen.queryByRole('button', { name: 'Ara' })).toBeNull()
    })

    it.each([
        ['bank-accounts', 'Maaş hesabım'],
        ['cards', 'Sanal kartım'],
        ['wheel', 'Ödül'],
        ['notes', 'Müşteri kart limitini sordu.'],
        ['sms', 'Hesabınıza giriş yapıldı.'],
        ['notifications', 'Yeni kampanya seni bekliyor.'],
        ['logins', 'iPhone 15'],
        ['accounts', 'TR330006100519786457841000'],
        ['feedbacks', 'Zeynep Kaya'],
        ['purchases', 'Hediye kartı 500 TL'],
    ])('lists the %s tab of the customer', async (tab, text) => {
        app.mock.state.signedIn = true
        const queries: URLSearchParams[] = []
        app.server.events.on('request:start', ({ request }) => {
            queries.push(new URL(request.url).searchParams)
        })
        app.open(`${SHOW}/${tab}`)

        expect(await screen.findByText(text)).toBeTruthy()
        expect(
            queries.some(
                query =>
                    query.get('UserId') === USER_ID ||
                    query.get('CustomerId') === CUSTOMER
            )
        ).toBe(true)
    })

    it('starts a call only after the confirmation', async () => {
        let started: null | string = null
        app.server.use(
            http.post(`${API_URL}/Employee/Calls/Start`, ({ request }) => {
                started = new URL(request.url).searchParams.get('userId')
                return HttpResponse.json({})
            })
        )
        app.mock.state.signedIn = true
        app.open(SHOW)

        await userEvent.click(
            await screen.findByRole('button', { name: 'Ara' })
        )
        const dialog = await screen.findByRole('alertdialog', {
            name: 'Müşteri aransın mı?',
        })
        expect(started).toBeNull()
        await userEvent.click(
            within(dialog).getByRole('button', { name: 'Aramayı başlat' })
        )

        expect(await screen.findByText('Arama başlatıldı.')).toBeTruthy()
        expect(started).toBe(USER_ID)
    })

    it('adds a wheel chance only after the confirmation', async () => {
        let called = false
        app.server.use(
            http.post(
                `${API_URL}/Employee/UserFortuneWheels/SpinTryAgain/${USER_ID}`,
                () => {
                    called = true
                    return HttpResponse.json(crypto.randomUUID())
                }
            )
        )
        app.mock.state.signedIn = true
        app.open(SHOW)

        await userEvent.click(
            await screen.findByRole('button', { name: 'Çark hakkı ekle' })
        )
        const dialog = await screen.findByRole('alertdialog')
        expect(called).toBe(false)
        await userEvent.click(
            within(dialog).getByRole('button', { name: 'Hak ekle' })
        )

        expect(await screen.findByText('Çark hakkı eklendi.')).toBeTruthy()
        expect(called).toBe(true)
    })

    it('saves the customer permissions chosen in the edit form', async () => {
        let body: unknown
        app.server.use(
            http.put(
                `${API_URL}/Employee/Customers/:id`,
                async ({ request }) => {
                    body = await request.json()
                    return new HttpResponse(null, { status: 204 })
                }
            )
        )
        app.mock.state.signedIn = true
        app.open(`/customers/edit/${CUSTOMER}`)

        await userEvent.click(await screen.findByLabelText('Transfer yap'))
        await userEvent.click(screen.getByRole('button', { name: 'Kaydet' }))

        await screen.findByText('Müşteri detayı')
        expect(body).toMatchObject({
            permissions: expect.arrayContaining([
                '5b1d7a6e-6f0b-4c6e-9a53-1f2d4b0f9a11',
            ]) as string[],
        })
    })
})
