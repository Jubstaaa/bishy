import type { Metadata } from 'next'
import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n'
import Image from 'next/image'

import { StoreBadges } from '@/components/layout/StoreBadges'
import { JsonLd } from '@/components/seo/JsonLd'
import { card } from '@/components/variants'
import { getEnv } from '@/env'
import { Campaigns } from '@/features/cashback/Campaigns'
import { InfoBand } from '@/features/cashback/InfoBand'
import { Faqs } from '@/features/faq/Faqs'
import { loadCashbacks } from '@/features/landing/loaders'
import { breadcrumbJsonLd, faqPageJsonLd } from '@/lib/jsonld'
import { pageMetadata } from '@/lib/metadata'

const t = getTranslator()

const STEPS = [
    { emoji: '📱', key: 'download' },
    { emoji: '💳', key: 'card' },
    { emoji: '🛍️', key: 'shop' },
    { emoji: '💰', key: 'earn' },
] as const
const FEATURES = ['noMinimum', 'instant', 'noCap'] as const
const TERMS = [
    'minimum',
    'brands',
    'virtualCard',
    'refund',
    'end',
    'cancel',
] as const
const FAQS = ['what', 'benefit', 'time'] as const

export const metadata: Metadata = pageMetadata({
    description: t('meta.cashbackDescription'),
    path: '/cashback',
    title: t('nav.cashback'),
})

export default async function CashbackPage(): Promise<ReactElement> {
    const env = getEnv()
    const cashbacks = await loadCashbacks(env.API_URL)
    const faqs = FAQS.map(key => ({
        answer: t(`cashback.faqs.items.${key}.answer`),
        id: key,
        question: t(`cashback.faqs.items.${key}.question`),
    }))
    const faqJsonLd = faqPageJsonLd(faqs)
    return (
        <div className="flex min-h-screen flex-col">
            <section className="container mx-auto px-4 pb-16 lg:px-0">
                <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2">
                    <div>
                        <h1 className="mb-4 text-4xl md:text-6xl">
                            {t.rich('cashback.hero.title', {
                                span: chunks => (
                                    <span className="text-accent font-bold">
                                        {chunks}
                                    </span>
                                ),
                            })}
                        </h1>
                        <p className="text-default-600 mb-8 text-lg">
                            {t('cashback.hero.description')}
                        </p>
                        <StoreBadges
                            badgeClassName="h-full w-auto object-contain"
                            className="flex h-9 items-start justify-start gap-2"
                        />
                    </div>
                    <div className="relative">
                        <Image
                            alt={t('cashback.hero.imageAlt')}
                            className="h-auto rounded-3xl"
                            fetchPriority="high"
                            height={2000}
                            priority
                            sizes="(min-width: 768px) 40vw, 90vw"
                            src="/images/cashback.webp"
                            width={500}
                        />
                    </div>
                </div>
            </section>
            <InfoBand
                columns="md:grid-cols-4"
                heading={t('cashback.steps.title')}
                id="steps"
                items={STEPS.map(({ emoji, key }) => ({
                    description: t(`cashback.steps.items.${key}.description`),
                    emoji,
                    title: t(`cashback.steps.items.${key}.title`),
                }))}
            />
            <Campaigns cashbacks={cashbacks} />
            <InfoBand
                columns="md:grid-cols-3"
                heading={t('cashback.features.title')}
                id="features"
                items={FEATURES.map(key => ({
                    description: t(
                        `cashback.features.items.${key}.description`
                    ),
                    title: t(`cashback.features.items.${key}.title`),
                }))}
            />
            <section
                aria-labelledby="terms"
                className="container mx-auto px-4 py-16 lg:px-0">
                <h2 className="mb-12 text-center text-3xl font-bold" id="terms">
                    {t('cashback.terms.title')}
                </h2>
                <div className={card.base({ className: 'mx-auto max-w-3xl' })}>
                    <ul className="list-disc space-y-4 pl-6">
                        {TERMS.map(key => (
                            <li className="text-default-600" key={key}>
                                {t(`cashback.terms.items.${key}`)}
                            </li>
                        ))}
                    </ul>
                </div>
            </section>
            <div className="py-16">
                <Faqs faqs={faqs} />
            </div>
            {faqJsonLd ? <JsonLd data={faqJsonLd} /> : null}
            <JsonLd
                data={breadcrumbJsonLd(env, [
                    { name: t('nav.home'), path: '/' },
                    { name: t('nav.cashback'), path: '/cashback' },
                ])}
            />
        </div>
    )
}
