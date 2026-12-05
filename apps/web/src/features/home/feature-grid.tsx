import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n'
import Image from 'next/image'

import { SpotlightCard } from '@/components/effects/spotlight-card'

const FEATURES = [
    {
        className: 'lg:col-span-7',
        height: 600,
        key: 'merchant',
        src: '/images/merchant.webp',
        width: 640,
    },
    {
        className: 'lg:col-span-5',
        height: 1500,
        key: 'accounts',
        src: '/images/landing_accounts.webp',
        width: 1500,
    },
    {
        className: 'lg:col-span-5',
        height: 600,
        key: 'cashback',
        src: '/images/landing_cashback.webp',
        width: 600,
    },
    {
        className: 'lg:col-span-7',
        height: 600,
        key: 'world',
        src: '/images/landing_features.webp',
        width: 600,
    },
] as const

export function FeatureGrid(): ReactElement {
    const t = getTranslator()
    return (
        <section className="container mx-auto grid grid-cols-1 gap-5 px-4 md:px-8 lg:grid-cols-12">
            {FEATURES.map((feature, index) => (
                <SpotlightCard
                    className={`min-h-[34rem] justify-between gap-8 p-8 lg:p-12 ${feature.className}`}
                    key={feature.key}>
                    <div className="relative flex flex-col gap-4">
                        <span
                            aria-hidden
                            className="font-mono text-xs tracking-[0.25em] text-glow">
                            {`0${String(index + 1)}`}
                        </span>
                        <h2 className="max-w-md text-3xl font-semibold tracking-tight text-balance lg:text-4xl">
                            {t(`home.features.${feature.key}.title`)}
                        </h2>
                        <p className="max-w-md leading-relaxed text-muted-foreground">
                            {t(`home.features.${feature.key}.description`)}
                        </p>
                    </div>
                    <div className="relative -mx-4 -mb-12 flex flex-1 items-end justify-center lg:-mb-16">
                        <div
                            aria-hidden="true"
                            className="absolute inset-x-10 bottom-0 h-2/3 rounded-full bg-brand/25 blur-3xl transition-opacity duration-500 group-hover:opacity-100 lg:opacity-60"
                        />
                        <Image
                            alt={t(`home.features.${feature.key}.alt`)}
                            className="relative max-h-80 w-auto object-contain transition-transform duration-700 group-hover:-translate-y-2 group-hover:scale-[1.03]"
                            height={feature.height}
                            sizes="(min-width: 1024px) 35vw, 85vw"
                            src={feature.src}
                            width={feature.width}
                        />
                    </div>
                </SpotlightCard>
            ))}
        </section>
    )
}
