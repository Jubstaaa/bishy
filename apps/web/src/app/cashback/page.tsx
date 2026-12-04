import type { Metadata } from 'next'
import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n'

import { SECTION_TITLE, SURFACE_CARD } from '@/components/layout/surfaces'
import { JsonLd } from '@/components/seo/json-ld'
import { getEnv } from '@/env'
import { Campaigns } from '@/features/cashback/campaigns'
import { CashbackHero } from '@/features/cashback/cashback-hero'
import { InfoBand } from '@/features/cashback/info-band'
import { Faqs } from '@/features/faq/faqs'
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
        <>
            <CashbackHero />
            <div className="flex flex-col gap-20 md:gap-28">
                <InfoBand
                    columns="lg:grid-cols-4"
                    heading={t('cashback.steps.title')}
                    id="steps"
                    items={STEPS.map(({ emoji, key }) => ({
                        description: t(
                            `cashback.steps.items.${key}.description`
                        ),
                        emoji,
                        title: t(`cashback.steps.items.${key}.title`),
                    }))}
                />
                <Campaigns cashbacks={cashbacks} />
                <InfoBand
                    columns="lg:grid-cols-3"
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
                    className="container mx-auto px-4 md:px-8">
                    <h2
                        className={`${SECTION_TITLE} mb-10 text-center`}
                        id="terms">
                        {t('cashback.terms.title')}
                    </h2>
                    <div
                        className={`${SURFACE_CARD} mx-auto max-w-3xl p-8 lg:p-10`}>
                        <ul className="flex list-disc flex-col gap-4 pl-5 marker:text-primary">
                            {TERMS.map(key => (
                                <li className="text-muted-foreground" key={key}>
                                    {t(`cashback.terms.items.${key}`)}
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>
                <Faqs faqs={faqs} />
            </div>
            {faqJsonLd ? <JsonLd data={faqJsonLd} /> : null}
            <JsonLd
                data={breadcrumbJsonLd(env, [
                    { name: t('nav.home'), path: '/' },
                    { name: t('nav.cashback'), path: '/cashback' },
                ])}
            />
        </>
    )
}
