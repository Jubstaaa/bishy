import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { useMockedApp } from '@/testing'

describe('access control', () => {
    const app = useMockedApp()

    it('hides the resources the employee may not list and blocks their routes', async () => {
        app.mock.state.signedIn = true
        app.mock.state.permissions = ['DisplayAccount']
        app.open('/customers')

        expect(await screen.findByText('Yetkin yok')).toBeTruthy()
        expect(
            await screen.findByRole('link', { name: 'Hesaplar' })
        ).toBeTruthy()
        expect(screen.queryByRole('link', { name: 'Müşteriler' })).toBeNull()
        expect(screen.queryByText('musteri0@bishy.example')).toBeNull()
    })
})
