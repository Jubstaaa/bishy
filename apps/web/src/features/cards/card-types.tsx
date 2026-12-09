import type { Locale } from '@bishy/i18n'
import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n/catalog'
import Image from 'next/image'

import type { CardType } from '@/lib/api-types'

import { SpotlightCard } from '@/components/effects/spotlight-card'

export function CardTypes({
    cardTypes,
    locale,
}: {
    cardTypes: readonly CardType[]
    locale: Locale
}): ReactElement {
    const t = getTranslator(locale)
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
                        <SpotlightCard
                            as="li"
                            className="items-center gap-6 p-8 text-center lg:p-10"
                            key={cardType.id}>
                            <div className="relative flex h-56 items-center justify-center px-10 py-6">
                                <div
                                    aria-hidden="true"
                                    className="absolute inset-8 rounded-full bg-brand/30 blur-3xl transition-opacity duration-500 group-hover:opacity-100 lg:opacity-60"
                                />
                                <Image
                                    alt={cardType.name}
                                    className="relative h-full w-auto -rotate-3 rounded-xl object-contain shadow-[0_30px_60px_-20px] shadow-brand/60 transition-transform duration-700 group-hover:rotate-0 group-hover:scale-[1.05]"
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
                        </SpotlightCard>
                    ))}
                </ul>
            )}
        </section>
    )
}
