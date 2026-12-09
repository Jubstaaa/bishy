import type { Locale } from '@bishy/i18n'
import type { Metadata } from 'next'
import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n/catalog'

import { StoreButtons } from '@/components/layout/store-buttons'
import { GRADIENT_TEXT } from '@/components/layout/surfaces'
import { JsonLd } from '@/components/seo/json-ld'
import { getEnv } from '@/env'
import { Campaigns } from '@/features/cashback/campaigns'
import { CashbackTerms } from '@/features/cashback/cashback-terms'
import { Faqs } from '@/features/faq/faqs'
import { HeroVisual } from '@/features/product/hero-visual'
import { IconFeatureGrid } from '@/features/product/icon-feature-grid'
import { ProductHero } from '@/features/product/product-hero'
import { StepRail } from '@/features/product/step-rail'
import { breadcrumbJsonLd, faqPageJsonLd } from '@/lib/jsonld'
import { loadCashbacks } from '@/lib/loaders'
import { pageMetadata } from '@/lib/metadata'

const STEPS = [
    { icon: 'icon-[lucide--smartphone]', key: 'download' },
    { icon: 'icon-[mynaui--credit-card]', key: 'card' },
    { icon: 'icon-[lucide--shopping-bag]', key: 'shop' },
    { icon: 'icon-[ph--money-wavy]', key: 'earn' },
] as const
const FEATURES = [
    { icon: 'icon-[lucide--badge-percent]', key: 'noMinimum' },
    { icon: 'icon-[lucide--zap]', key: 'instant' },
    { icon: 'icon-[lucide--infinity]', key: 'noCap' },
] as const
const FAQS = ['what', 'benefit', 'time'] as const

export function cashbackMetadata(locale: Locale): Metadata {
    const t = getTranslator(locale)
    return pageMetadata({
        description: t('meta.cashbackDescription'),
        locale,
        path: '/cashback',
        title: t('nav.cashback'),
    })
}

export async function CashbackPage({
    locale,
}: {
    locale: Locale
}): Promise<ReactElement> {
    const t = getTranslator(locale)
    const env = getEnv()
    const cashbacks = await loadCashbacks(env.API_URL, locale)
    const faqs = FAQS.map(key => ({
        answer: t(`cashback.faqs.items.${key}.answer`),
        id: key,
        question: t(`cashback.faqs.items.${key}.question`),
    }))
    const faqJsonLd = faqPageJsonLd(faqs)
    return (
        <>
            <ProductHero
                action={<StoreButtons />}
                description={t('cashback.hero.description')}
                title={t.rich('cashback.hero.title', {
                    span: chunks => (
                        <span className={GRADIENT_TEXT}>{chunks}</span>
                    ),
                })}
                titleId="cashback-title"
                visual={
                    <HeroVisual
                        image={{
                            alt: t('cashback.hero.imageAlt'),
                            height: 1186,
                            src: '/images/cashback.webp',
                            width: 1000,
                        }}
                    />
                }
            />
            <div className="flex flex-col gap-24 pb-8 md:gap-32">
                <StepRail
                    heading={t('cashback.steps.title')}
                    id="steps"
                    steps={STEPS.map(({ icon, key }) => ({
                        description: t(
                            `cashback.steps.items.${key}.description`
                        ),
                        icon: <span aria-hidden className={`${icon} size-7`} />,
                        title: t(`cashback.steps.items.${key}.title`),
                    }))}
                />
                <Campaigns cashbacks={cashbacks} locale={locale} />
                <IconFeatureGrid
                    heading={t('cashback.features.title')}
                    id="features"
                    items={FEATURES.map(({ icon, key }) => ({
                        description: t(
                            `cashback.features.items.${key}.description`
                        ),
                        icon,
                        title: t(`cashback.features.items.${key}.title`),
                    }))}
                />
                <CashbackTerms locale={locale} />
                <Faqs faqs={faqs} locale={locale} />
            </div>
            {faqJsonLd ? <JsonLd data={faqJsonLd} /> : null}
            <JsonLd
                data={breadcrumbJsonLd(env, locale, [
                    { name: t('nav.home'), path: '/' },
                    { name: t('nav.cashback'), path: '/cashback' },
                ])}
            />
        </>
    )
}
