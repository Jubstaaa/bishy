import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Home02, Users01 } from '@untitledui/icons'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'

import { Sidebar } from '../layout/Sidebar'
import { MobileNavigationHeader } from './MobileHeader'
import { NavButton } from './NavButton'
import { NavList } from './NavList'

const items = [
    { href: '/', icon: Home02, label: 'Genel bakış' },
    { divider: true as const },
    {
        icon: Users01,
        items: [
            { href: '/customers', label: 'Müşteriler' },
            { href: '/accounts', label: 'Hesaplar' },
        ],
        label: 'Kayıtlar',
    },
]

describe('navigation', () => {
    it('marks the active link as the current page', () => {
        render(<NavList activeUrl="/customers" items={items} />)

        expect(
            screen
                .getByRole('link', { name: 'Müşteriler' })
                .getAttribute('aria-current')
        ).toBe('page')
        expect(
            screen
                .getByRole('link', { name: 'Genel bakış' })
                .getAttribute('aria-current')
        ).toBeNull()
    })

    it('opens the drawer of the mobile header with the labels it is given', async () => {
        render(
            <MobileNavigationHeader
                closeLabel="Menüyü kapat"
                logo={<span>Bishy</span>}
                openLabel="Menüyü aç">
                <NavList items={items} />
            </MobileNavigationHeader>
        )
        await userEvent.click(screen.getByRole('button', { name: 'Menüyü aç' }))

        expect(
            screen.getByRole('button', { name: 'Menüyü kapat' })
        ).toBeTruthy()
    })

    it('has no axe violations in the sidebar', async () => {
        const { container } = render(
            <Sidebar logo={<span>Bishy</span>} navigationLabel="Ana menü">
                <NavList activeUrl="/" items={items} />
                <NavButton href="/" icon={Home02} label="Genel bakış" />
            </Sidebar>
        )

        expect((await axe(container)).violations).toEqual([])
    })
})
