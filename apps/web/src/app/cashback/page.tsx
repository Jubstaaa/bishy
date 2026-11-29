import type { Metadata } from 'next'
import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n'
import { CreditCard, Smartphone, Sparkles, Wallet } from 'lucide-react'
import Image from 'next/image'

import { Campaigns } from '@/components/cashback/Campaigns'
import { InfoCards } from '@/components/InfoCards'
import { JsonLd } from '@/components/JsonLd'
import { Faqs } from '@/components/landing/Faqs'
import { StoreBadges } from '@/components/StoreBadges'
import { card } from '@/components/styles'
import { getEnv } from '@/env'
import { breadcrumbJsonLd, faqPageJsonLd } from '@/lib/jsonld'
import { loadCashbacks } from '@/lib/landing'
import { pageMetadata } from '@/lib/metadata'
import { storesFromEnv } from '@/lib/stores'

export const revalidate = 3600

const t = getTranslator()

const STEPS = [
    { icon: Smartphone, key: 'download' },
    { icon: CreditCard, key: 'card' },
    { icon: Wallet, key: 'shop' },
    { icon: Sparkles, key: 'earn' },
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
const FAQS = ['what', 'benefit', 'time', 'refund'] as const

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
            <section className="grid items-center gap-8 py-12 md:grid-cols-2">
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
                    <p className="text-muted mb-8 text-lg">
                        {t('cashback.hero.description')}
                    </p>
                    <StoreBadges stores={storesFromEnv(env)} />
                </div>
                <Image
                    alt={t('cashback.hero.imageAlt')}
                    className="mx-auto h-auto max-h-[560px] w-auto rounded-3xl"
                    height={2000}
                    priority
                    sizes="(min-width: 768px) 40vw, 80vw"
                    src="/images/cashback.webp"
                    width={1687}
                />
            </section>
            <InfoCards
                heading={t('cashback.steps.title')}
                id="steps"
                items={STEPS.map(({ icon, key }) => ({
                    description: t(`cashback.steps.items.${key}.description`),
                    icon,
                    title: t(`cashback.steps.items.${key}.title`),
                }))}
            />
            <Campaigns cashbacks={cashbacks} />
            <InfoCards
                heading={t('cashback.features.title')}
                id="features"
                items={FEATURES.map(key => ({
                    description: t(
                        `cashback.features.items.${key}.description`
                    ),
                    title: t(`cashback.features.items.${key}.title`),
                }))}
            />
            <section aria-labelledby="terms" className="py-12">
                <h2 className="mb-10 text-center text-3xl font-bold" id="terms">
                    {t('cashback.terms.title')}
                </h2>
                <div className={`${card.base()} mx-auto max-w-3xl p-6`}>
                    <ul className="list-disc space-y-4 ps-6">
                        {TERMS.map(key => (
                            <li className="text-muted" key={key}>
                                {t(`cashback.terms.items.${key}`)}
                            </li>
                        ))}
                    </ul>
                </div>
            </section>
            <section aria-labelledby="faqs" className="py-12">
                <h2 className="mb-6 text-3xl font-bold" id="faqs">
                    {t('landing.faqs')}
                </h2>
                <Faqs faqs={faqs} />
            </section>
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
