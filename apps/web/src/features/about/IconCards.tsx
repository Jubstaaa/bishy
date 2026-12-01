import type { ReactElement } from 'react'

import { card } from '@/components/variants'

export interface IconCard {
    content: string
    icon: string
    title: string
}

const CARD = card.base({ className: 'w-full gap-4 px-3 py-5' })

export function IconCards({
    cards,
    id,
    title,
}: {
    cards: readonly IconCard[]
    id: string
    title: string
}): ReactElement {
    return (
        <section
            aria-labelledby={id}
            className="container mx-auto flex flex-col items-center justify-center gap-4 pt-20 sm:px-16 md:justify-evenly md:px-0 md:py-0">
            <div className="flex flex-col items-center justify-center text-center">
                <h2 className="text-2xl font-semibold" id={id}>
                    {title}
                </h2>
            </div>
            <ul className="grid w-full grid-cols-1 gap-4 px-4 pt-14 md:grid-cols-2 lg:px-0">
                {cards.map(item => (
                    <li className={CARD} key={item.title}>
                        <div className="flex items-start gap-3">
                            <span
                                aria-hidden
                                className={`${item.icon} size-6 flex-shrink-0`}
                            />
                            <div className="flex flex-col gap-1">
                                <h3 className="text-lg leading-none font-semibold">
                                    {item.title}
                                </h3>
                                <p className="text-gray-500 dark:text-default-500">
                                    {item.content}
                                </p>
                            </div>
                        </div>
                    </li>
                ))}
            </ul>
        </section>
    )
}
