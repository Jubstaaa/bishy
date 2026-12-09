import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import { useMockedApp } from '@/testing'

describe('access control', () => {
    const app = useMockedApp()

    it('hides the resources the employee may not list and blocks their routes', async () => {
        app.mock.state.signedIn = true
        app.mock.state.permissions = ['DisplayBank']
        app.open('/customers')

        expect(await screen.findByText('Yetkin yok')).toBeTruthy()
        const navigation = screen.getByRole('navigation', {
            name: 'Ana gezinme',
        })
        await userEvent.click(
            await within(navigation).findByRole('button', {
                name: 'Banka ve kurumlar',
            })
        )
        expect(
            await within(navigation).findByRole('link', { name: 'Bankalar' })
        ).toBeTruthy()

        expect(
            within(navigation).queryByRole('link', { name: 'Müşteriler' })
        ).toBeNull()
        expect(
            within(navigation).queryByRole('link', { name: 'Hesaplar' })
        ).toBeNull()
        expect(screen.queryByText('musteri0@bishy.example')).toBeNull()
    })
})
