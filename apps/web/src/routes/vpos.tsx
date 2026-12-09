import type { Locale } from '@bishy/i18n'
import type { Metadata } from 'next'
import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n/catalog'
import { Button } from '@bishy/ui/components/button'
import Link from 'next/link'

import { GLOW_BUTTON } from '@/components/layout/surfaces'
import { JsonLd } from '@/components/seo/json-ld'
import { getEnv } from '@/env'
import { IconFeatureGrid } from '@/features/product/icon-feature-grid'
import { ProductHero } from '@/features/product/product-hero'
import { glowOnNewLine } from '@/features/product/rich-text'
import { CheckoutMock } from '@/features/product/ui-mocks'
import { LazyVposForm } from '@/features/vpos/lazy-vpos-form'
import { VposCost, VposHighlights } from '@/features/vpos/vpos-sections'
import { breadcrumbJsonLd } from '@/lib/jsonld'
import { pageMetadata } from '@/lib/metadata'

const FEATURES = [
    { icon: 'icon-[mynaui--credit-card]', key: 'options' },
    { icon: 'icon-[ph--money-wavy]', key: 'nextDay' },
    { icon: 'icon-[iconoir--card-lock]', key: 'secure' },
    { icon: 'icon-[f7--arrow-down-doc]', key: 'rates' },
] as const

export function vposMetadata(locale: Locale): Metadata {
    const t = getTranslator(locale)
    return pageMetadata({
        description: t('meta.vposDescription'),
        locale,
        path: '/vpos',
        title: t('nav.vpos'),
    })
}

export function VposPage({ locale }: { locale: Locale }): ReactElement {
    const t = getTranslator(locale)
    const env = getEnv()
    return (
        <div className="flex flex-col gap-24 pb-8 md:gap-32">
            <ProductHero
                action={
                    <Button asChild className={GLOW_BUTTON} size="lg">
                        <Link href="#form">
                            {t('vpos.hero.button')}
                            <span
                                aria-hidden
                                className="icon-[lucide--arrow-down-right] size-5"
                            />
                        </Link>
                    </Button>
                }
                description={t('vpos.hero.description')}
                title={t.rich('vpos.hero.title', { span: glowOnNewLine })}
                titleId="vpos-title"
                visual={<CheckoutMock locale={locale} />}
            />
            <IconFeatureGrid
                heading={t('vpos.steps.heading')}
                id="vpos-features"
                items={FEATURES.map(({ icon, key }) => ({
                    description: t(`vpos.steps.items.${key}.description`),
                    icon,
                    title: t(`vpos.steps.items.${key}.title`),
                }))}
            />
            <VposHighlights locale={locale} />
            <div className="container mx-auto px-4 md:px-8">
                <LazyVposForm
                    apiUrl={env.API_URL}
                    locale={locale}
                    title={t('vpos.form.title')}
                />
            </div>
            <VposCost locale={locale} />
            <JsonLd
                data={breadcrumbJsonLd(env, locale, [
                    { name: t('nav.home'), path: '/' },
                    { name: t('nav.vpos'), path: '/vpos' },
                ])}
            />
        </div>
    )
}
