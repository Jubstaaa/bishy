import type { Metadata } from 'next'
import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n'
import Image from 'next/image'

import { BlurIn } from '@/components/motion/BlurIn'
import { JsonLd } from '@/components/seo/JsonLd'
import { getEnv } from '@/env'
import { CardTypes } from '@/features/cards/CardTypes'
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
            <div className="container relative mx-auto flex flex-col-reverse items-center justify-between rounded-2xl px-4 md:flex-row md:rounded-3xl md:px-8">
                <section className="my-8 flex flex-col items-center justify-center gap-6 md:my-14">
                    <div className="flex flex-col gap-6">
                        <BlurIn
                            as="h1"
                            className="text-ui-primary text-start text-[clamp(2.125rem,1.142rem+3.659vw,4rem)] leading-none font-bold whitespace-pre-line"
                            delay={0.1}
                            duration={1.6}
                            offset={{ x: 17 }}>
                            {t('card.title')}
                        </BlurIn>
                        <BlurIn
                            className="text-ui-secondary text-start text-base md:text-lg md:leading-6"
                            delay={0.3}
                            duration={1.7}
                            offset={{ x: 18 }}>
                            {t('card.description')}
                        </BlurIn>
                    </div>
                </section>
                <BlurIn
                    className="relative inset-0 w-1/4 shrink-0"
                    delay={0.1}
                    duration={1.6}
                    offset={{ y: 300 }}>
                    <Image
                        alt=""
                        className="h-auto w-full"
                        fetchPriority="high"
                        height={2822}
                        priority
                        sizes="(min-width: 768px) 25vw, 192px"
                        src="/images/card.webp"
                        width={2035}
                    />
                </BlurIn>
            </div>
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
