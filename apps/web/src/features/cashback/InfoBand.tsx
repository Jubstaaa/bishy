import type { ReactElement } from 'react'

import { SECTION_TITLE, SURFACE_CARD } from '@/components/layout/surfaces'

export interface InfoItem {
    description: string
    emoji?: string
    title: string
}

export function InfoBand({
    columns,
    heading,
    id,
    items,
}: {
    columns: 'lg:grid-cols-3' | 'lg:grid-cols-4'
    heading: string
    id: string
    items: readonly InfoItem[]
}): ReactElement {
    return (
        <section
            aria-labelledby={id}
            className="container mx-auto px-4 md:px-8">
            <h2 className={`${SECTION_TITLE} mb-10 text-center`} id={id}>
                {heading}
            </h2>
            <ul className={`grid grid-cols-1 gap-5 sm:grid-cols-2 ${columns}`}>
                {items.map(({ description, emoji, title }) => (
                    <li className={`${SURFACE_CARD} gap-4 p-7`} key={title}>
                        {emoji ? (
                            <span
                                aria-hidden
                                className="flex size-14 items-center justify-center rounded-2xl bg-muted text-3xl transition-transform duration-300 group-hover:scale-105">
                                {emoji}
                            </span>
                        ) : null}
                        <h3 className="text-xl font-semibold tracking-tight">
                            {title}
                        </h3>
                        <p className="leading-relaxed text-muted-foreground">
                            {description}
                        </p>
                    </li>
                ))}
            </ul>
        </section>
    )
}
