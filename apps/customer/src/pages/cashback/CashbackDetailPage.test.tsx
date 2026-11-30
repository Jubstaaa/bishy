import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import { useMockedApp } from '@/testing'

describe('campaign detail', () => {
    const app = useMockedApp()

    it('opens from the list and shows the terms and the period', async () => {
        app.mock.state.signedIn = true
        app.open('/cashback')
        await userEvent.click(
            await screen.findByRole('link', { name: 'Migros' })
        )

        expect(
            await screen.findByRole('heading', { name: 'Migros' })
        ).toBeTruthy()
        expect(await screen.findByText('Kullanım koşulları')).toBeTruthy()
        expect(screen.getByText('Kampanya koşulları geçerlidir.')).toBeTruthy()
        expect(screen.getByText('Süresiz')).toBeTruthy()
    })

    it('says so when the campaign does not exist', async () => {
        app.mock.state.signedIn = true
        app.open('/cashback/missing')

        expect(await screen.findByText('Kampanya bulunamadı.')).toBeTruthy()
    })
})
