import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'

import { MetricCard } from './MetricCard'

describe('MetricCard', () => {
    it('renders label, value, delta and its spoken description', () => {
        render(
            <MetricCard
                delta="%12"
                deltaDescription="artış"
                hint="geçen aya göre"
                label="Aktif müşteri"
                trend="up"
                value="1.284"
            />
        )

        expect(screen.getByText('Aktif müşteri')).toBeTruthy()
        expect(screen.getByText('1.284')).toBeTruthy()
        expect(screen.getByText('artış')).toBeTruthy()
        expect(screen.getByText('geçen aya göre')).toBeTruthy()
    })

    it('renders an icon next to the label', () => {
        render(
            <MetricCard
                icon={<svg data-testid="icon" />}
                label="Ciro"
                value="1"
            />
        )

        expect(screen.getByTestId('icon')).toBeTruthy()
    })

    it('has no axe violations in either direction', async () => {
        const { container } = render(
            <>
                <MetricCard delta="%3" label="Ciro" trend="up" value="₺1,2 M" />
                <MetricCard
                    delta="%5"
                    label="İade"
                    trend="down"
                    value="₺20 B"
                />
            </>
        )

        expect((await axe(container)).violations).toEqual([])
    })
})
