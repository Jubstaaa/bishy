import type { Metadata } from 'next'
import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n'
import Image from 'next/image'

import { CardTypes } from '@/components/cards/CardTypes'
import { JsonLd } from '@/components/JsonLd'
import { card } from '@/components/styles'
import { getEnv } from '@/env'
import { breadcrumbJsonLd } from '@/lib/jsonld'
import { loadCardTypes } from '@/lib/landing'
import { pageMetadata } from '@/lib/metadata'

export const revalidate = 3600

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
            <section
                className={`${card.base()} bg-accent/10 my-12 flex-col-reverse items-center justify-between gap-8 p-8 md:flex-row`}>
                <div className="flex flex-col gap-6">
                    <h1 className="text-4xl leading-tight font-bold whitespace-pre-line lg:text-6xl">
                        {t('card.title')}
                    </h1>
                    <p className="text-muted text-lg">
                        {t('card.description')}
                    </p>
                </div>
                <Image
                    alt=""
                    className="h-auto w-48 md:w-1/4"
                    height={2822}
                    priority
                    sizes="(min-width: 768px) 25vw, 192px"
                    src="/images/card.webp"
                    width={2035}
                />
            </section>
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
