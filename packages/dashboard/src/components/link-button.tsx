import type { ReactNode } from 'react'

import { Button } from '@bishy/ui/components/button'
import { Link } from 'react-router'

export function LinkButton({
    children,
    to,
    variant = 'outline',
}: {
    children: ReactNode
    to: string
    variant?: 'default' | 'ghost' | 'outline'
}) {
    return (
        <Button asChild variant={variant}>
            <Link to={to}>{children}</Link>
        </Button>
    )
}
