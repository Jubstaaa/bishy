import type { ReactNode } from 'react'

import { Alert, AlertDescription, AlertTitle } from '@bishy/ui/components/alert'
import { CircleAlert, CircleCheck, Info, TriangleAlert } from 'lucide-react'

const TONES = {
    error: { icon: CircleAlert, role: 'alert', variant: 'destructive' },
    info: { icon: Info, role: 'status', variant: 'default' },
    success: { icon: CircleCheck, role: 'status', variant: 'success' },
    warning: { icon: TriangleAlert, role: 'alert', variant: 'warning' },
} as const

export function StatusAlert({
    children,
    className,
    title,
    tone = 'info',
}: {
    children?: ReactNode
    className?: string
    title?: ReactNode
    tone?: keyof typeof TONES
}) {
    const { icon: Icon, role, variant } = TONES[tone]
    return (
        <Alert className={className} role={role} variant={variant}>
            <Icon aria-hidden="true" />
            {title ? <AlertTitle>{title}</AlertTitle> : null}
            {children ? <AlertDescription>{children}</AlertDescription> : null}
        </Alert>
    )
}
