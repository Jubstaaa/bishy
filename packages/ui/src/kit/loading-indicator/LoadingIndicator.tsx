'use client'

import type { ReactElement } from 'react'

import { cx } from '../utils/cx'

const styles = {
    lg: { label: 'text-lg font-medium', root: 'gap-4', spinner: 'size-14' },
    md: { label: 'text-sm font-medium', root: 'gap-4', spinner: 'size-12' },
    sm: { label: 'text-sm font-medium', root: 'gap-4', spinner: 'size-8' },
    xl: { label: 'text-lg font-medium', root: 'gap-5', spinner: 'size-16' },
}

interface LoadingIndicatorProps {
    isLabelHidden?: boolean
    label: string
    size?: keyof typeof styles
}

export const LoadingIndicator = ({
    isLabelHidden = false,
    label,
    size = 'sm',
}: LoadingIndicatorProps): ReactElement => (
    <div
        className={cx(
            'flex flex-col items-center justify-center',
            styles[size].root
        )}
        role="status">
        <svg
            aria-hidden="true"
            className={cx('animate-spin', styles[size].spinner)}
            fill="none"
            viewBox="0 0 32 32">
            <circle
                className="text-bg-tertiary"
                cx="16"
                cy="16"
                r="14"
                stroke="currentColor"
                strokeWidth="4"
            />
            <circle
                className="stroke-fg-brand-primary"
                cx="16"
                cy="16"
                fill="none"
                r="14"
                strokeDasharray="100"
                strokeDashoffset="75"
                strokeLinecap="round"
                strokeWidth="4"
            />
        </svg>
        <span
            className={cx(
                'text-ui-secondary',
                styles[size].label,
                isLabelHidden && 'sr-only'
            )}>
            {label}
        </span>
    </div>
)
