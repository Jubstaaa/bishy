import type { Metadata } from 'next'
import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n'
import Image from 'next/image'

import { AuroraSection } from '@/components/effects/aurora-section'
import { JsonLd } from '@/components/seo/json-ld'
import { getEnv } from '@/env'
import { CardTypes } from '@/features/cards/card-types'
import { HeroCopy } from '@/features/product/product-hero'
import { HeroStage } from '@/features/scene/hero-stage'
import { breadcrumbJsonLd } from '@/lib/jsonld'
import { loadCardTypes } from '@/lib/loaders'
import { pageMetadata } from '@/lib/metadata'

const t = getTranslator()

export const metadata: Metadata = pageMetadata({
    description: t('meta.cardDescription'),
    path: '/bishy-card',
    title: t('nav.card'),
})

export default async function BishyCardPage(): Promise<ReactElement> {
    const env = getEnv()
    const cardTypes = await loadCardTypes(env.API_URL)
    return (
        <div className="flex flex-col gap-24 pb-8 md:gap-32">
            <AuroraSection floor labelledBy="card-title">
                <HeroStage
                    fallback={
                        <Image
                            alt=""
                            className="absolute inset-0 m-auto h-[78%] w-auto -rotate-6 animate-float-slow drop-shadow-[0_40px_80px_rgba(0,140,255,0.35)] motion-reduce:animate-none"
                            height={971}
                            priority
                            sizes="(min-width: 1024px) 30rem, 70vw"
                            src="/images/card.webp"
                            width={700}
                        />
                    }>
                    <HeroCopy
                        action={null}
                        description={t('card.description')}
                        title={t('card.title')}
                        titleId="card-title"
                    />
                </HeroStage>
            </AuroraSection>
            <CardTypes cardTypes={cardTypes} />
            <JsonLd
                data={breadcrumbJsonLd(env, [
                    { name: t('nav.home'), path: '/' },
                    { name: t('nav.card'), path: '/bishy-card' },
                ])}
            />
        </div>
    )
}
