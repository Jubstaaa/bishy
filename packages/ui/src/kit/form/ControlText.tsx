import type { ReactElement, ReactNode } from 'react'

import { Text as AriaText } from 'react-aria-components'

import { cx } from '../utils/cx'

export type ControlSize = 'md' | 'sm'

export const controlTextStyles: Record<
    ControlSize,
    { hint: string; label: string; root: string }
> = {
    md: { hint: 'text-md', label: 'text-md font-medium', root: 'gap-3' },
    sm: { hint: 'text-sm', label: 'text-sm font-medium', root: 'gap-2' },
}

export const ControlLabel = ({
    children,
    size,
}: {
    children: ReactNode
    size: ControlSize
}): ReactElement => (
    <span
        className={cx(
            'text-ui-secondary select-none',
            controlTextStyles[size].label
        )}>
        {children}
    </span>
)

export const ControlHint = ({
    children,
    size,
}: {
    children: ReactNode
    size: ControlSize
}): ReactElement => (
    <AriaText
        className={cx(
            'block pl-6 text-tertiary',
            size === 'md' && 'pl-8',
            controlTextStyles[size].hint
        )}
        slot="description">
        {children}
    </AriaText>
)
