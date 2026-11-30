'use client'

import type { ReactElement } from 'react'
import type { DefaultLegendContentProps } from 'recharts'

import { cx } from '../utils/cx'

export const ChartLegend = ({
    className,
    payload = [],
}: DefaultLegendContentProps & { className?: string }): ReactElement => (
    <ul className={cx('flex flex-row flex-wrap justify-end gap-3', className)}>
        {payload.map(entry => (
            <li
                className="flex items-center gap-2 text-sm text-tertiary"
                key={String(entry.value)}>
                <span
                    className={cx(
                        'block size-2 rounded-full bg-current ring-[0.5px] ring-black/10 ring-inset',
                        entry.color
                    )}
                    style={{ color: entry.color }}
                />
                {entry.value}
            </li>
        ))}
    </ul>
)
