import {
    fireEvent,
    render,
    screen,
    waitFor,
    within,
} from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

import { MobileMenu } from '@/components/layout/header-menus'

vi.mock('next/navigation', () => ({ usePathname: () => '/cashback' }))

const menus = [
    {
        label: 'Bireysel',
        links: [
            { href: '/bishy-card', label: 'Bishy Kart' },
            { href: '/cashback', label: 'Cashback' },
        ],
    },
]

describe('MobileMenu', () => {
    it('opens the links in a sheet and marks the current page', async () => {
        render(
            <MobileMenu
                closeLabel="Menüyü kapat"
                menus={menus}
                openLabel="Menü"
                title="Menü"
            />
        )
        fireEvent.click(screen.getByRole('button', { name: 'Menü' }))

        const sheet = await screen.findByRole('dialog', { name: 'Menü' })
        expect(
            within(sheet)
                .getByRole('link', { name: 'Cashback' })
                .getAttribute('aria-current')
        ).toBe('page')
        expect(
            within(sheet)
                .getByRole('link', { name: 'Bishy Kart' })
                .getAttribute('aria-current')
        ).toBeNull()

        fireEvent.click(
            within(sheet).getByRole('button', { name: 'Menüyü kapat' })
        )
        await waitFor(() => {
            expect(screen.queryByRole('dialog')).toBeNull()
        })
    })
})
