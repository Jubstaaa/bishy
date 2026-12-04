import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { useMockedApp } from '@/testing'

describe('support', () => {
    const app = useMockedApp()

    it('shows the account manager and the corporate support contact', async () => {
        app.mock.state.signedIn = true
        app.open('/support')

        expect(await screen.findByText('Ayşe Demir')).toBeTruthy()
        expect(
            screen
                .getByRole('link', { name: 'ayse.demir@bishy.example' })
                .getAttribute('href')
        ).toBe('mailto:ayse.demir@bishy.example')
        expect(
            screen.getByRole('link', { name: '444 27 49' }).getAttribute('href')
        ).toBe('tel:4442749')
        expect(
            screen.getByRole('link', { name: 'kurumsaldestek@bishy.com.tr' })
        ).toBeTruthy()
    })
})
