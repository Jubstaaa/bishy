import type { ReactElement, ReactNode } from 'react'

import { cx } from '../utils/cx'

interface SidebarProps {
    children: ReactNode
    className?: string
    footer?: ReactNode
    isCollapsed?: boolean
    logo: ReactNode
    navigationLabel: string
}

export const Sidebar = ({
    children,
    className,
    footer,
    isCollapsed = false,
    logo,
    navigationLabel,
}: SidebarProps): ReactElement => (
    <aside
        className={cx(
            'flex h-full flex-col gap-6 bg-ui-primary px-3 py-5 ring-1 ring-ui-secondary',
            isCollapsed ? 'w-19 items-center' : 'w-65',
            className
        )}>
        <div className={cx('px-2', isCollapsed && 'px-0')}>{logo}</div>
        <nav aria-label={navigationLabel} className="flex-1 overflow-y-auto">
            {children}
        </nav>
        {footer}
    </aside>
)
