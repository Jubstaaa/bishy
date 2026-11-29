import type { CardType } from '@bishy/api'
import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n'
import Image from 'next/image'

import { card } from '@/components/styles'

export function CardTypes({
    cardTypes,
}: {
    cardTypes: readonly CardType[]
}): ReactElement {
    const t = getTranslator()
    const visible = cardTypes.filter(cardType => cardType.imageUrl.large)
    return (
        <section aria-labelledby="card-types" className="py-12">
            <h2 className="mb-8 text-3xl font-semibold" id="card-types">
                {t('card.types')}
            </h2>
            {visible.length === 0 ? (
                <p className="text-muted py-12 text-center" role="status">
                    {t('card.empty')}
                </p>
            ) : (
                <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {visible.map(cardType => (
                        <li
                            className={`${card.base()} gap-3 p-5`}
                            key={cardType.id}>
                            <Image
                                alt={cardType.name}
                                className="h-auto w-full rounded-xl"
                                height={320}
                                src={cardType.imageUrl.large ?? ''}
                                width={500}
                            />
                            <h3 className="text-xl font-semibold">
                                {cardType.name}
                            </h3>
                            <p className="text-muted">{cardType.description}</p>
                            {cardType.isVirtual && (
                                <p className="bg-accent/10 w-fit rounded-full px-3 py-1 text-sm font-medium">
                                    {t('card.virtual')}
                                </p>
                            )}
                        </li>
                    ))}
                </ul>
            )}
        </section>
    )
}
