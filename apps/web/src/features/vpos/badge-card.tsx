import type { ReactElement, ReactNode } from 'react'

import { SURFACE_CARD } from '@/components/layout/surfaces'

export function BadgeCard({
    badge,
    button,
    className = '',
    description,
    title,
}: {
    badge: ReactNode
    button?: ReactNode
    className?: string
    description: string
    title: ReactNode
}): ReactElement {
    return (
        <article
            className={`${SURFACE_CARD} justify-between gap-10 p-8 lg:p-10 ${className}`}>
            <span className="flex size-16 items-center justify-center rounded-2xl bg-brand text-white shadow-[0_0_40px_-8px] shadow-brand transition-transform duration-300 group-hover:scale-105">
                {badge}
            </span>
            <div className="flex flex-col items-start gap-4">
                <h2 className="text-2xl leading-tight font-semibold tracking-tight lg:text-3xl">
                    {title}
                </h2>
                <p className="leading-relaxed text-muted-foreground">
                    {description}
                </p>
                {button}
            </div>
        </article>
    )
}
