import type { LucideIcon } from 'lucide-react'
import type { ReactElement } from 'react'

import { card } from '@/components/styles'

export interface InfoItem {
    description: string
    icon?: LucideIcon
    title: string
}

export function InfoCards({
    heading,
    hideHeading = false,
    id,
    items,
}: {
    heading: string
    hideHeading?: boolean
    id: string
    items: readonly InfoItem[]
}): ReactElement {
    return (
        <section aria-labelledby={id} className="py-12">
            <h2
                className={
                    hideHeading
                        ? 'sr-only'
                        : 'mb-10 text-center text-3xl font-bold'
                }
                id={id}>
                {heading}
            </h2>
            <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(14rem,1fr))]">
                {items.map(({ description, icon: Icon, title }) => (
                    <li className={`${card.base()} gap-3 p-6`} key={title}>
                        {Icon && (
                            <Icon
                                aria-hidden
                                className="text-accent size-8"
                                strokeWidth={1.75}
                            />
                        )}
                        <h3 className="text-lg font-semibold">{title}</h3>
                        <p className="text-muted">{description}</p>
                    </li>
                ))}
            </ul>
        </section>
    )
}
