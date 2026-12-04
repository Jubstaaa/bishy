import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n'
import Image from 'next/image'

const FEATURES = [
    {
        className: 'lg:col-span-3',
        height: 600,
        key: 'merchant',
        src: '/images/merchant.webp',
        width: 640,
    },
    {
        className: 'lg:col-span-2',
        height: 1500,
        key: 'accounts',
        src: '/images/landing_accounts.webp',
        width: 1500,
    },
    {
        className: 'lg:col-span-2',
        height: 600,
        key: 'cashback',
        src: '/images/landing_cashback.webp',
        width: 600,
    },
    {
        className: 'lg:col-span-3',
        height: 600,
        key: 'world',
        src: '/images/landing_features.webp',
        width: 600,
    },
] as const

export function Features(): ReactElement {
    const t = getTranslator()
    return (
        <section className="container mx-auto grid grid-cols-1 gap-5 px-4 md:px-8 lg:grid-cols-5">
            {FEATURES.map(feature => (
                <article
                    className={`group relative flex flex-col items-center gap-8 overflow-hidden rounded-[2rem] border bg-card p-8 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10 lg:p-10 ${feature.className}`}
                    key={feature.key}>
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-24 left-1/2 size-72 -translate-x-1/2 rounded-full bg-primary/10 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                    />
                    <div className="relative flex flex-col items-center gap-3">
                        <h2 className="text-3xl font-semibold tracking-tight text-balance text-foreground lg:text-4xl">
                            {t(`home.features.${feature.key}.title`)}
                        </h2>
                        <p className="max-w-md text-base text-muted-foreground">
                            {t(`home.features.${feature.key}.description`)}
                        </p>
                    </div>
                    <Image
                        alt={t(`home.features.${feature.key}.alt`)}
                        className="relative mt-auto h-auto max-h-80 w-auto max-w-full rounded-3xl object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                        height={feature.height}
                        sizes="(min-width: 1024px) 40vw, 90vw"
                        src={feature.src}
                        width={feature.width}
                    />
                </article>
            ))}
        </section>
    )
}
