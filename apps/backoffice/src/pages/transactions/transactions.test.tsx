import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'

import { useMockedApp } from '@/testing'

const ACCOUNT_PATH = '/accounts/show/a0000000-0000-4000-8000-000000000000'

describe('transactions', () => {
    const app = useMockedApp()

    it('shows the transactions of the account on its page without axe violations', async () => {
        app.mock.state.signedIn = true
        app.open(ACCOUNT_PATH)

        expect(await screen.findByText('Maaş yatırma')).toBeTruthy()
        expect(screen.getByText('Kahve Dünyası')).toBeTruthy()
        expect((await axe(document.body)).violations).toEqual([])
    })

    it('filters the transactions on the server', async () => {
        app.mock.state.signedIn = true
        app.open(ACCOUNT_PATH)
        await screen.findByText('Maaş yatırma')

        await userEvent.type(
            screen.getByRole('searchbox', { name: 'Ara' }),
            'maaş{Enter}'
        )

        expect(await screen.findByText('1 kayıttan 1-1')).toBeTruthy()
        expect(screen.queryByText('Kahve Dünyası')).toBeNull()
    })

    it('opens the detail of a transaction', async () => {
        app.mock.state.signedIn = true
        app.open(ACCOUNT_PATH)
        const row = await screen.findByRole('row', { name: /Maaş yatırma/ })
        await userEvent.click(within(row).getByRole('link'))

        expect(await screen.findByText('Bishy Market A.Ş.')).toBeTruthy()
        expect(await screen.findByText('Para yatırma')).toBeTruthy()
    })

    it('shows the unresolved feedback and new call request counts in the menu', async () => {
        app.mock.state.signedIn = true
        app.open('/')

        const navigation = await screen.findByRole('navigation', {
            name: 'Ana gezinme',
        })
        const support = await within(navigation).findByRole('button', {
            name: /Destek/,
        })
        expect(
            await within(support).findByLabelText(
                'Yanıt bekleyen geri bildirim'
            )
        ).toBeTruthy()
        expect(
            within(support).getByLabelText('Yeni arama talebi').textContent
        ).toBe('1')

        await userEvent.click(support)
        const feedbacks = within(navigation)
            .getByRole('link', { name: 'Geri bildirimler' })
            .closest('li')
        expect(feedbacks).not.toBeNull()
        expect(
            within(feedbacks as HTMLElement).getByLabelText(
                'Yanıt bekleyen geri bildirim'
            )
        ).toBeTruthy()
    })
})
