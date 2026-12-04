import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n'

import type { CardType } from '@/lib/apiTypes'

import { CardCarousel } from '@/features/cards/CardCarousel'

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
            className="relative container mx-auto w-full px-4 lg:px-0">
            {visible.length === 0 ? (
                <p className="text-tertiary py-12 text-center" role="status">
                    {t('card.empty')}
                </p>
            ) : (
                <CardCarousel cardTypes={visible} />
            )}
        </section>
    )
}
