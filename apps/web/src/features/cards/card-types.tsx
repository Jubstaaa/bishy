import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n'
import Image from 'next/image'

import type { CardType } from '@/lib/api-types'

import { SURFACE_CARD } from '@/components/layout/surfaces'

export function CardTypes({
    cardTypes,
}: {
    cardTypes: readonly CardType[]
}): ReactElement {
    const t = getTranslator()
    const visible = cardTypes.filter(cardType => cardType.imageUrl.large)
    return (
        <section
            aria-label={t('card.types')}
            className="container mx-auto w-full px-4 md:px-8">
            {visible.length === 0 ? (
                <p
                    className="py-12 text-center text-muted-foreground"
                    role="status">
                    {t('card.empty')}
                </p>
            ) : (
                <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {visible.map(cardType => (
                        <li
                            className={`${SURFACE_CARD} items-center gap-6 p-8 text-center lg:p-10`}
                            key={cardType.id}>
                            <div className="flex h-56 items-center justify-center rounded-3xl bg-muted/60 px-10 py-6">
                                <Image
                                    alt={cardType.name}
                                    className="h-full w-auto rounded-xl object-contain shadow-lg transition-transform duration-500 group-hover:scale-[1.03]"
                                    height={320}
                                    sizes="(min-width: 1024px) 14rem, 50vw"
                                    src={cardType.imageUrl.large ?? ''}
                                    width={500}
                                />
                            </div>
                            <h2 className="text-2xl font-semibold tracking-tight">
                                {cardType.name}
                            </h2>
                            <p className="leading-relaxed text-muted-foreground">
                                {cardType.description}
                            </p>
                        </li>
                    ))}
                </ul>
            )}
        </section>
    )
}
