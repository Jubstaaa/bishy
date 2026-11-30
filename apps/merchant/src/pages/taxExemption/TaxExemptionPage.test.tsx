import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import { useMockedApp } from '@/testing'

describe('tax exemption calculator', () => {
    const app = useMockedApp()

    it('shows the yearly saving once every field is filled', async () => {
        app.mock.state.signedIn = true
        app.open('/tax-exemption')
        await screen.findByRole('heading', {
            name: 'Vergi muafiyeti hesaplama',
        })
        expect(screen.queryByText(/79\.200/u)).toBeNull()

        const answers = {
            'Ayda çalışılan gün sayısı': '22',
            'Ay sayısı': '12',
            'Çalışan sayısı': '10',
            'Günlük yemek bedeli (TL)': '150',
            'Vergi muafiyeti (%)': '20',
        }
        for (const [label, value] of Object.entries(answers))
            await userEvent.type(screen.getByLabelText(label), value)

        expect((await screen.findByText(/79\.200/u)).textContent).toContain('₺')
    })
})
