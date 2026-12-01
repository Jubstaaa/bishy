import type { ReactNode } from 'react'

import { Button } from '@bishy/ui/kit'

const COLORS = {
    default: 'primary',
    ghost: 'tertiary',
    outline: 'secondary',
} as const

export function LinkButton({
    children,
    to,
    variant = 'outline',
}: {
    children: ReactNode
    to: string
    variant?: keyof typeof COLORS
}) {
    return (
        <Button color={COLORS[variant]} href={to}>
            {children}
        </Button>
    )
}
