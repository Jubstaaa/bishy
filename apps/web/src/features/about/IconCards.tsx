import type { ReactElement } from 'react'

import { SECTION_TITLE, SURFACE_CARD } from '@/components/layout/surfaces'

export interface IconCard {
    content: string
    icon: string
    title: string
}

export function IconCards({
    cards,
    columns,
    id,
    title,
}: {
    cards: readonly IconCard[]
    columns: 'lg:grid-cols-3' | 'lg:grid-cols-4'
    id: string
    title: string
}): ReactElement {
    return (
        <section
            aria-labelledby={id}
            className="container mx-auto px-4 md:px-8">
            <h2 className={`${SECTION_TITLE} mb-10 text-center`} id={id}>
                {title}
            </h2>
            <ul className={`grid grid-cols-1 gap-5 sm:grid-cols-2 ${columns}`}>
                {cards.map(item => (
                    <li
                        className={`${SURFACE_CARD} gap-4 p-7`}
                        key={item.title}>
                        <span className="flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                            <span
                                aria-hidden
                                className={`${item.icon} size-6`}
                            />
                        </span>
                        <h3 className="text-lg font-semibold tracking-tight">
                            {item.title}
                        </h3>
                        <p className="leading-relaxed text-muted-foreground">
                            {item.content}
                        </p>
                    </li>
                ))}
            </ul>
        </section>
    )
}
