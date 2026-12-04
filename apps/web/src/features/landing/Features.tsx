import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n'
import Image from 'next/image'

import { AnimatedCard } from '@/components/motion/AnimatedCard'

const FEATURES = [
    {
        className: '',
        height: 600,
        key: 'merchant',
        src: '/images/merchant.webp',
        width: 640,
    },
    {
        className: 'lg:row-span-2',
        height: 1500,
        key: 'accounts',
        src: '/images/landing_accounts.webp',
        width: 1500,
    },
    {
        className: 'lg:row-span-3',
        height: 600,
        key: 'cashback',
        src: '/images/landing_cashback.webp',
        width: 600,
    },
    {
        className: 'lg:row-span-2',
        height: 600,
        key: 'world',
        src: '/images/landing_features.webp',
        width: 600,
    },
] as const

export function Features(): ReactElement {
    const t = getTranslator()
    return (
        <section className="container relative mx-auto grid grid-cols-1 gap-10 px-4 md:px-8 lg:grid-cols-2">
            {FEATURES.map(feature => (
                <AnimatedCard
                    cardClassName="items-center justify-around p-8"
                    className={feature.className}
                    key={feature.key}>
                    <div className="flex flex-col items-center justify-center gap-4">
                        <h2 className="text-ui-primary relative block text-center text-4xl font-medium lg:text-5xl">
                            {t(`home.features.${feature.key}.title`)}
                        </h2>
                        <p className="text-ui-secondary relative block w-full text-center text-base font-semibold">
                            {t(`home.features.${feature.key}.description`)}
                        </p>
                    </div>
                    <Image
                        alt={t(`home.features.${feature.key}.alt`)}
                        className="h-auto max-w-full rounded-[40px]"
                        height={feature.height}
                        sizes="(min-width: 1024px) 40vw, 80vw"
                        src={feature.src}
                        width={feature.width}
                    />
                </AnimatedCard>
            ))}
        </section>
    )
}
