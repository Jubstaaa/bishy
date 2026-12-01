'use client'

import type { ReactElement } from 'react'
import type { TooltipContentProps } from 'recharts'

interface ChartTooltipProps extends Partial<TooltipContentProps> {
    formatValue?: (value: number | string) => string
}

const toDisplay = (
    value: unknown,
    formatValue?: (value: number | string) => string
): string => {
    const raw =
        typeof value === 'number' || typeof value === 'string' ? value : ''

    return formatValue ? formatValue(raw) : String(raw)
}

export const ChartTooltip = ({
    active,
    formatValue,
    label,
    payload = [],
}: ChartTooltipProps): null | ReactElement => {
    if (!active || payload.length === 0) return null

    return (
        <div className="flex flex-col gap-0.5 rounded-lg bg-primary-solid px-3 py-2 shadow-lg">
            {label !== undefined && (
                <p className="text-xs font-semibold text-white">
                    {String(label)}
                </p>
            )}
            {payload.map(entry => (
                <p
                    className="text-xs text-tooltip-supporting-text"
                    key={String(entry.dataKey)}>
                    {`${String(entry.name)}: ${toDisplay(entry.value, formatValue)}`}
                </p>
            ))}
        </div>
    )
}
