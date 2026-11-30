import type { ReactNode } from 'react'

import { Badge } from '@bishy/ui/kit'

const COLORS = {
    danger: 'error',
    info: 'brand',
    neutral: 'gray',
    success: 'success',
    warning: 'warning',
} as const

export type StatusTone = keyof typeof COLORS

export function StatusBadge({
    children,
    tone,
}: {
    children: ReactNode
    tone: StatusTone
}) {
    return (
        <Badge color={COLORS[tone]} size="sm" type="pill-color">
            {children}
        </Badge>
    )
}
