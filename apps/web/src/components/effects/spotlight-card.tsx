import type { ReactElement, ReactNode } from 'react'

import { SURFACE_CARD } from '@/components/layout/surfaces'

export function SpotlightCard({
    as: Tag = 'article',
    children,
    className = '',
}: {
    as?: 'article' | 'li'
    children: ReactNode
    className?: string
}): ReactElement {
    return <Tag className={`${SURFACE_CARD} ${className}`}>{children}</Tag>
}
