import type { ReactElement } from 'react'

import { card } from '@/components/variants'

export interface InfoItem {
    description: string
    emoji?: string
    title: string
}

const CARD = card.base({
    className: 'bg-background/60 p-0 backdrop-blur-lg',
})

export function InfoBand({
    columns,
    heading,
    id,
    items,
}: {
    columns: 'md:grid-cols-3' | 'md:grid-cols-4'
    heading: string
    id: string
    items: readonly InfoItem[]
}): ReactElement {
    const centered = items.some(item => item.emoji !== undefined)
    return (
        <section
            aria-labelledby={id}
            className="bg-default-50 px-4 py-16 lg:px-0">
            <div className="container mx-auto">
                <h2 className="mb-12 text-center text-3xl font-bold" id={id}>
                    {heading}
                </h2>
                <ul className={`grid grid-cols-1 gap-8 ${columns}`}>
                    {items.map(({ description, emoji, title }) => (
                        <li
                            className={`${CARD} p-6 ${centered ? 'text-center' : ''}`}
                            key={title}>
                            {emoji && (
                                <div aria-hidden className="mb-4 text-2xl">
                                    {emoji}
                                </div>
                            )}
                            {centered ? (
                                <h3 className="mb-2 font-semibold">{title}</h3>
                            ) : (
                                <h3 className="mb-4 text-xl font-semibold">
                                    {title}
                                </h3>
                            )}
                            <p className="text-default-600">{description}</p>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    )
}
