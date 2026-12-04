import type { ReactElement, ReactNode } from 'react'

import { SoftCard } from '@/features/vpos/soft-card'

export function ReasonsCard({
    className,
    items,
    title,
}: {
    className: string
    items: readonly { description: string; title: string }[]
    title: ReactNode
}): ReactElement {
    return (
        <SoftCard className={className}>
            <h2 className="text-2xl leading-tight font-semibold tracking-tight lg:text-3xl">
                {title}
            </h2>
            <ul className="grid gap-4 sm:grid-cols-2">
                {items.map(item => (
                    <li className="flex gap-3" key={item.title}>
                        <span
                            aria-hidden
                            className="mt-0.5 icon-[lucide--circle-check] size-5 shrink-0 text-primary"
                        />
                        <p className="flex flex-col gap-1">
                            <span className="font-semibold">{item.title}</span>
                            <span className="text-muted-foreground">
                                {item.description}
                            </span>
                        </p>
                    </li>
                ))}
            </ul>
        </SoftCard>
    )
}
