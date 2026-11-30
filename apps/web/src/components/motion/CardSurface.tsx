import type { ReactElement, ReactNode } from 'react'

import Link from 'next/link'

import { card } from '@/components/variants'

export function CardSurface({
    cardClassName,
    children,
    href,
}: {
    cardClassName?: string
    children: ReactNode
    href?: string
}): ReactElement {
    const classes = card.base({
        className: `h-full w-full overflow-hidden ${cardClassName ?? ''}`,
    })
    return href ? (
        <Link className={classes} href={href}>
            {children}
        </Link>
    ) : (
        <div className={classes}>{children}</div>
    )
}
