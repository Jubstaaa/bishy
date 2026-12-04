import type { Metadata } from 'next'
import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n'
import Image from 'next/image'

import { DarkPanel } from '@/components/layout/dark-panel'
import { HERO_TITLE } from '@/components/layout/surfaces'
import { JsonLd } from '@/components/seo/json-ld'
import { getEnv } from '@/env'
import { CardTypes } from '@/features/cards/card-types'
import { loadCardTypes } from '@/features/landing/loaders'
import { breadcrumbJsonLd } from '@/lib/jsonld'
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
        <>
            <DarkPanel className="-mt-8 lg:-mt-16" labelledBy="card-title">
                <div className="container mx-auto grid items-center gap-12 px-6 py-16 md:px-12 lg:grid-cols-[1.3fr_1fr] lg:py-24">
                    <div className="flex flex-col items-center gap-7 text-center lg:items-start lg:text-left">
                        <h1
                            className={`${HERO_TITLE} whitespace-pre-line`}
                            id="card-title">
                            {t('card.title')}
                        </h1>
                        <p className="max-w-xl text-base text-white/70 md:text-lg">
                            {t('card.description')}
                        </p>
                    </div>
                    <div className="relative mx-auto w-56 md:w-64">
                        <div
                            aria-hidden="true"
                            className="absolute inset-0 rounded-full bg-brand/50 blur-3xl"
                        />
                        <Image
                            alt=""
                            className="relative h-auto w-full -rotate-6 animate-float-slow drop-shadow-[0_30px_60px_rgba(0,140,255,0.35)] motion-reduce:animate-none"
                            fetchPriority="high"
                            height={971}
                            priority
                            sizes="(min-width: 768px) 16rem, 14rem"
                            src="/images/card.webp"
                            width={700}
                        />
                    </div>
                </div>
            </DarkPanel>
            <CardTypes cardTypes={cardTypes} />
            <JsonLd
                data={breadcrumbJsonLd(env, [
                    { name: t('nav.home'), path: '/' },
                    { name: t('nav.card'), path: '/bishy-card' },
                ])}
            />
        </>
    )
}
