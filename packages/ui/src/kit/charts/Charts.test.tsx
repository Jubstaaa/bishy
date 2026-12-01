import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { ChartLegend } from './ChartLegend'
import { ChartTooltip } from './ChartTooltip'

describe('charts', () => {
    it('renders one tooltip row per series with the formatted value', () => {
        render(
            <ChartTooltip
                active
                formatValue={value => `${value} bin ₺`}
                label="Oca"
                payload={[
                    {
                        dataKey: 'ciro',
                        graphicalItemId: 'ciro',
                        name: 'Ciro',
                        value: 12,
                    },
                    {
                        dataKey: 'cashback',
                        graphicalItemId: 'cashback',
                        name: 'Cashback',
                        value: 4,
                    },
                ]}
            />
        )

        expect(screen.getByText('Ciro: 12 bin ₺')).toBeTruthy()
        expect(screen.getByText('Cashback: 4 bin ₺')).toBeTruthy()
    })

    it('renders nothing when the tooltip is inactive', () => {
        const { container } = render(
            <ChartTooltip active={false} payload={[]} />
        )

        expect(container.innerHTML).toBe('')
    })

    it('omits the title when the tooltip has no label', () => {
        const { container } = render(
            <ChartTooltip
                active
                payload={[
                    {
                        dataKey: 'v',
                        graphicalItemId: 'v',
                        name: 'Aktif',
                        value: 3,
                    },
                ]}
            />
        )

        expect(container.textContent).toBe('Aktif: 3')
    })

    it('lists the legend entries', () => {
        render(
            <ChartLegend
                payload={[{ color: '#0A8CFF', type: 'line', value: 'Ciro' }]}
            />
        )

        expect(screen.getByText('Ciro')).toBeTruthy()
    })
})
