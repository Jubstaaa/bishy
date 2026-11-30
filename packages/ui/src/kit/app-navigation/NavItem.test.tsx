import { render, screen } from '@testing-library/react'
import { Home02 } from '@untitledui/icons'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'

import { Sidebar } from '../layout/Sidebar'
import { NavItem } from './NavItem'

describe('navigation', () => {
    it('marks the active link as the current page', () => {
        render(
            <>
                <NavItem current href="/" icon={Home02}>
                    Genel bakış
                </NavItem>
                <NavItem href="/customers">Müşteriler</NavItem>
            </>
        )

        expect(
            screen
                .getByRole('link', { name: 'Genel bakış' })
                .getAttribute('aria-current')
        ).toBe('page')
        expect(
            screen
                .getByRole('link', { name: 'Müşteriler' })
                .getAttribute('aria-current')
        ).toBeNull()
    })

    it('has no axe violations in the sidebar', async () => {
        const { container } = render(
            <Sidebar logo={<span>Bishy</span>} navigationLabel="Ana menü">
                <NavItem current href="/" icon={Home02}>
                    Genel bakış
                </NavItem>
            </Sidebar>
        )

        expect((await axe(container)).violations).toEqual([])
    })
})
