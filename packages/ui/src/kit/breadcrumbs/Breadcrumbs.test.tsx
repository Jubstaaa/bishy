import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'

import { Breadcrumbs } from './Breadcrumbs'

const items = [
    { href: '/', id: 'home', label: 'Panel' },
    { href: '/customers', id: 'customers', label: 'Müşteriler' },
    { id: 'detail', label: 'Ayşe Yılmaz' },
]

describe('Breadcrumbs', () => {
    it('renders the trail and marks the last item as the current page', () => {
        render(<Breadcrumbs aria-label="Sayfa yolu" items={items} />)

        expect(screen.getByRole('list', { name: 'Sayfa yolu' })).toBeTruthy()
        expect(
            screen.getByText('Ayşe Yılmaz').getAttribute('aria-current')
        ).toBe('page')
    })

    it('has no axe violations', async () => {
        const { container } = render(
            <Breadcrumbs aria-label="Sayfa yolu" items={items} />
        )

        expect((await axe(container)).violations).toEqual([])
    })
})
