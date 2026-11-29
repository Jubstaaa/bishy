import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n'
import Image from 'next/image'

import { card } from '@/components/styles'

const FEATURES = [
    {
        height: 600,
        key: 'merchant',
        src: '/images/merchant.webp',
        width: 640,
    },
    {
        height: 1500,
        key: 'accounts',
        src: '/images/landing_accounts.webp',
        width: 1500,
    },
    {
        height: 600,
        key: 'cashback',
        src: '/images/landing_cashback.webp',
        width: 600,
    },
    {
        height: 600,
        key: 'world',
        src: '/images/landing_features.webp',
        width: 600,
    },
] as const

export function Features(): ReactElement {
    const t = getTranslator()
    return (
        <div className="grid gap-6 py-12 lg:grid-cols-2">
            {FEATURES.map(feature => (
                <article
                    aria-labelledby={`feature-${feature.key}`}
                    className={`${card.base()} items-center justify-between gap-6 p-8 text-center`}
                    key={feature.key}>
                    <div className="flex flex-col gap-4">
                        <h2
                            className="text-3xl font-medium lg:text-4xl"
                            id={`feature-${feature.key}`}>
                            {t(`home.features.${feature.key}.title`)}
                        </h2>
                        <p className="text-muted font-semibold">
                            {t(`home.features.${feature.key}.description`)}
                        </p>
                    </div>
                    <Image
                        alt={t(`home.features.${feature.key}.alt`)}
                        className="h-auto max-h-80 w-auto rounded-3xl"
                        height={feature.height}
                        sizes="(min-width: 1024px) 40vw, 80vw"
                        src={feature.src}
                        width={feature.width}
                    />
                </article>
            ))}
        </div>
    )
}
