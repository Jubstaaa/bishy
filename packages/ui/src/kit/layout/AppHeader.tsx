import type { ReactElement, ReactNode } from 'react'

import { cx } from '../utils/cx'

interface AppHeaderProps {
    children?: ReactNode
    className?: string
    leading?: ReactNode
    trailing?: ReactNode
}

export const AppHeader = ({
    children,
    className,
    leading,
    trailing,
}: AppHeaderProps): ReactElement => (
    <header
        className={cx(
            'sticky top-0 z-10 flex h-16 items-center justify-between gap-3 bg-ui-primary px-4 ring-1 ring-ui-secondary',
            className
        )}>
        <div className="flex min-w-0 items-center gap-3">
            {leading}
            {children}
        </div>
        <div className="flex items-center gap-2">{trailing}</div>
    </header>
)
