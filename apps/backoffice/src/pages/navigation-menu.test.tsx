import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import { useMockedApp } from '@/testing'

describe('navigation menu', () => {
    const app = useMockedApp()

    it('opens the navigation in a drawer and closes it after a choice', async () => {
        app.mock.state.signedIn = true
        app.open('/')
        await userEvent.click(
            await screen.findByRole('button', { name: 'Menüyü aç' })
        )

        const drawer = await screen.findByRole('dialog')
        await userEvent.click(
            await within(drawer).findByRole('button', {
                name: 'Banka ve kurumlar',
            })
        )
        await userEvent.click(
            await within(drawer).findByRole('link', { name: 'Bankalar' })
        )

        expect(
            await screen.findByRole('heading', { name: 'Bankalar' })
        ).toBeTruthy()
        expect(screen.queryByRole('dialog')).toBeNull()
    })

    it('groups the pages and opens the group of the current page', async () => {
        app.mock.state.signedIn = true
        app.open('/sms-logs')
        const navigation = await screen.findByRole('navigation', {
            name: 'Ana gezinme',
        })

        const reports = await within(navigation).findByRole('button', {
            name: 'Raporlar',
        })
        expect(reports.getAttribute('aria-expanded')).toBe('true')
        expect(
            within(navigation)
                .getByRole('button', { name: 'Destek' })
                .getAttribute('aria-expanded')
        ).toBe('false')
        expect(
            within(navigation).getByRole('link', { name: 'SMS kayıtları' })
        ).toBeTruthy()
        expect(
            within(navigation).queryByRole('link', { name: 'Bankalar' })
        ).toBeNull()
    })

    it('finds a page by search without its Turkish letters and opens it with Enter', async () => {
        app.mock.state.signedIn = true
        app.open('/')
        const navigation = await screen.findByRole('navigation', {
            name: 'Ana gezinme',
        })
        const search = await within(navigation).findByRole('searchbox', {
            name: 'Menüde ara',
        })

        await userEvent.type(search, 'bin')
        expect(
            within(navigation).getByRole('link', { name: "Banka BIN'leri" })
        ).toBeTruthy()
        expect(
            within(navigation).queryByRole('link', { name: 'Müşteriler' })
        ).toBeNull()

        await userEvent.clear(search)
        await userEvent.type(search, 'sms kayit{Enter}')

        expect(
            await screen.findByRole('heading', { name: 'SMS kayıtları' })
        ).toBeTruthy()
        expect((search as HTMLInputElement).value).toBe('')
    })

    it('says so when no page matches the search', async () => {
        app.mock.state.signedIn = true
        app.open('/')
        const navigation = await screen.findByRole('navigation', {
            name: 'Ana gezinme',
        })

        await userEvent.type(
            await within(navigation).findByRole('searchbox', {
                name: 'Menüde ara',
            }),
            'zzz'
        )

        expect(within(navigation).getByText('Eşleşen sayfa yok')).toBeTruthy()
    })
})
