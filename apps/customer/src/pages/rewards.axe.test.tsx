import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'

import { useMockedApp } from '@/testing'

describe('rewards accessibility', () => {
    const app = useMockedApp()

    it.each([
        ['/wheel', 'BishyÇark', 'Çevirmek İçin Dokun'],
        ['/market', 'Bishy Market', 'Kahve Kuponu'],
        ['/market/history', 'Ödül Geçmişi', 'Kahve Kuponu'],
        [
            '/market/a2000000-0000-4000-8000-000000000000',
            'Kahve Kuponu',
            'Ödülü Al',
        ],
        [
            '/cashback/e1000000-0000-4000-8000-000000000001',
            'Migros',
            'Kullanım koşulları',
        ],
    ])('has no axe violations on %s', async (path, heading, content) => {
        app.mock.state.signedIn = true
        app.open(path)
        await screen.findByRole('heading', { name: heading })
        await screen.findAllByText(content)

        expect((await axe(document.body)).violations).toEqual([])
    })

    it('has no axe violations in the story viewer', async () => {
        app.mock.state.signedIn = true
        app.open('/')
        await userEvent.click(
            await screen.findByRole('button', {
                name: 'Duyurular hikayelerini aç',
            })
        )
        const dialog = await screen.findByRole('dialog')

        expect((await axe(dialog)).violations).toEqual([])
    })
})
