import type { ReactNode } from 'react'

import { buttonVariants } from '@heroui/react'
import { Link } from 'react-aria-components'

export function LinkButton({
    children,
    to,
    variant = 'secondary',
}: {
    children: ReactNode
    to: string
    variant?: 'primary' | 'secondary' | 'tertiary'
}) {
    return (
        <Link className={buttonVariants({ variant })} href={to}>
            {children}
        </Link>
    )
}
