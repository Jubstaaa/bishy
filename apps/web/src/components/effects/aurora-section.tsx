import type { ReactElement, ReactNode } from 'react'

import { AuroraBackdrop } from '@/components/effects/aurora-backdrop'

export function AuroraSection({
    as: Tag = 'section',
    children,
    className = '',
    floor = false,
    labelledBy,
}: {
    as?: 'div' | 'header' | 'section'
    children: ReactNode
    className?: string
    floor?: boolean
    labelledBy?: string
}): ReactElement {
    return (
        <Tag
            aria-labelledby={labelledBy}
            className={`relative isolate -mt-30 overflow-hidden pt-30 lg:-mt-40 lg:pt-40 ${className}`}>
            <AuroraBackdrop floor={floor} />
            {children}
        </Tag>
    )
}
