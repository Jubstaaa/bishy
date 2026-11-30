import type { ReactNode } from 'react'

import { Badge } from '@bishy/ui/components/badge'

const TONES = {
    danger: 'bg-destructive/10 text-destructive',
    info: 'bg-primary/10 text-primary',
    neutral: 'bg-muted text-muted-foreground',
    success: 'bg-success/12 text-success',
    warning: 'bg-warning/15 text-warning',
} as const

export type StatusTone = keyof typeof TONES

export function StatusBadge({
    children,
    tone,
}: {
    children: ReactNode
    tone: StatusTone
}) {
    return (
        <Badge className={TONES[tone]} variant="secondary">
            {children}
        </Badge>
    )
}
