import type { ReactElement, ReactNode } from 'react'

import { ArrowDown, ArrowUp } from '@untitledui/icons'

import { cx } from '../utils/cx'

export type MetricTrend = 'down' | 'up'

interface MetricCardProps {
    className?: string
    delta?: string
    deltaDescription?: string
    hint?: string
    icon?: ReactNode
    label: string
    trend?: MetricTrend
    value: string
}

export const MetricCard = ({
    className,
    delta,
    deltaDescription,
    hint,
    icon,
    label,
    trend = 'up',
    value,
}: MetricCardProps): ReactElement => {
    const TrendIcon = trend === 'up' ? ArrowUp : ArrowDown

    return (
        <article
            className={cx(
                'rounded-xl bg-ui-primary p-5 shadow-xs ring-1 ring-ui-secondary',
                className
            )}>
            <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-medium text-tertiary">{label}</p>
                {icon && (
                    <span
                        aria-hidden="true"
                        className="text-fg-quaternary [&_svg]:size-4">
                        {icon}
                    </span>
                )}
            </div>
            <p className="mt-2 text-display-sm font-semibold text-ui-primary">
                {value}
            </p>
            {(delta ?? hint) && (
                <div className="mt-3 flex items-center gap-2 text-sm">
                    {delta && (
                        <span
                            className={cx(
                                'flex items-center gap-0.5 font-medium',
                                trend === 'up'
                                    ? 'text-success-primary'
                                    : 'text-error-primary'
                            )}>
                            <TrendIcon aria-hidden="true" className="size-4" />
                            {delta}
                            {deltaDescription && (
                                <span className="sr-only">
                                    {deltaDescription}
                                </span>
                            )}
                        </span>
                    )}
                    {hint && <span className="text-tertiary">{hint}</span>}
                </div>
            )}
        </article>
    )
}
