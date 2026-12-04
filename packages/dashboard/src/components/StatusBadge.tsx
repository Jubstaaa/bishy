import type { ReactNode } from 'react'

import { Badge } from '@bishy/ui/components/badge'

const VARIANTS = {
    danger: 'danger',
    info: 'info',
    neutral: 'secondary',
    success: 'success',
    warning: 'warning',
} as const

export type StatusTone = keyof typeof VARIANTS

export function StatusBadge({
    children,
    tone,
}: {
    children: ReactNode
    tone: StatusTone
}) {
    return <Badge variant={VARIANTS[tone]}>{children}</Badge>
}
