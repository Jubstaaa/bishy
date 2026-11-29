import type { ReactElement } from 'react'

import Image from 'next/image'

import { card } from '@/components/styles'

export interface Tile {
    badge?: string
    description: string
    id: string
    image: null | string | undefined
    title: string
}

export function Tiles({
    heading,
    id,
    tiles,
}: {
    heading: string
    id: string
    tiles: readonly Tile[]
}): null | ReactElement {
    if (tiles.length === 0) {
        return null
    }
    return (
        <section aria-labelledby={id} className="py-8">
            <h2 className="mb-6 text-2xl font-semibold" id={id}>
                {heading}
            </h2>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {tiles.map(tile => (
                    <li className={card.base()} key={tile.id}>
                        {tile.image ? (
                            <Image
                                alt={tile.title}
                                height={160}
                                src={tile.image}
                                width={320}
                            />
                        ) : null}
                        <h3 className={card.title()}>{tile.title}</h3>
                        <p className={card.description()}>{tile.description}</p>
                        {tile.badge ? (
                            <p className="text-accent text-sm">{tile.badge}</p>
                        ) : null}
                    </li>
                ))}
            </ul>
        </section>
    )
}
