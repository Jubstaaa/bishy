import { THREE_D_SECURE_URL } from '@bishy/mocks'
import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe } from 'vitest-axe'

import { useMockedApp } from '@/testing'

describe('card deposit', () => {
    const app = useMockedApp()
    const assign = vi.fn()

    afterEach(() => {
        vi.unstubAllGlobals()
        assign.mockClear()
    })

    it('warns, shows fee and total, then hands over to 3-D Secure', async () => {
        app.mock.state.signedIn = true
        app.open('/deposit/card')
        await userEvent.click(
            await screen.findByRole('button', { name: /Maaş kartım/u })
        )
        const warning = within(await screen.findByRole('alertdialog'))
        expect(warning.getByText(/nakit olarak çekilemez/u)).toBeTruthy()
        await userEvent.click(
            warning.getByRole('button', { name: 'Anladım, devam et' })
        )
        await userEvent.type(await screen.findByLabelText('Tutar'), '100')
        await userEvent.click(screen.getByRole('button', { name: 'Devam' }))

        expect(await screen.findByText('₺103,00')).toBeTruthy()
        const { hash, host, href, origin, pathname, protocol, search } =
            window.location
        vi.stubGlobal('location', {
            assign,
            hash,
            host,
            href,
            origin,
            pathname,
            protocol,
            search,
        })
        await userEvent.click(
            screen.getByRole('button', { name: 'Onayla ve yatır' })
        )

        await vi.waitFor(() => {
            expect(assign).toHaveBeenCalledWith(THREE_D_SECURE_URL)
        })
    })

    it('offers the deposit methods on the hub', async () => {
        app.mock.state.signedIn = true
        app.open('/deposit')

        expect(
            await screen.findByText('Banka/Kredi kartı ile yatır')
        ).toBeTruthy()
        expect((await axe(document.body)).violations).toEqual([])
    })
})

describe('deposit result', () => {
    const app = useMockedApp()

    it.each([
        ['?ok', 'İşlem başarılı'],
        ['?fail', 'İşlem başarısız'],
    ])('shows the outcome for %s', async (query, title) => {
        app.mock.state.signedIn = true
        app.open(`/deposit/result${query}`)

        expect(await screen.findByRole('status')).toHaveProperty(
            'textContent',
            title
        )
        expect((await axe(document.body)).violations).toEqual([])
    })

    it('says so when opened without an outcome', async () => {
        app.mock.state.signedIn = true
        app.open('/deposit/result')

        expect(
            await screen.findByText('Bu sayfa bir ödeme sonucu olmadan açıldı.')
        ).toBeTruthy()
    })
})
