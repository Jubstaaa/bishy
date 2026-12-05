import type { Metadata } from 'next'
import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n'
import { Button } from '@bishy/ui/components/button'
import Link from 'next/link'

import { GLOW_BUTTON } from '@/components/layout/surfaces'
import { JsonLd } from '@/components/seo/json-ld'
import { getEnv } from '@/env'
import { HeroVisual } from '@/features/product/hero-visual'
import { IconFeatureGrid } from '@/features/product/icon-feature-grid'
import { ProductHero } from '@/features/product/product-hero'
import { glowOnNewLine } from '@/features/product/rich-text'
import { LazyVposForm } from '@/features/vpos/lazy-vpos-form'
import { VposCost, VposHighlights } from '@/features/vpos/vpos-sections'
import { breadcrumbJsonLd } from '@/lib/jsonld'
import { pageMetadata } from '@/lib/metadata'

const t = getTranslator()

const FEATURES = [
    { icon: 'icon-[mynaui--credit-card]', key: 'options' },
    { icon: 'icon-[ph--money-wavy]', key: 'nextDay' },
    { icon: 'icon-[iconoir--card-lock]', key: 'secure' },
    { icon: 'icon-[f7--arrow-down-doc]', key: 'rates' },
] as const

export const metadata: Metadata = pageMetadata({
    description: t('meta.vposDescription'),
    path: '/vpos',
    title: t('nav.vpos'),
})

export default function VposPage(): ReactElement {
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
                visual={
                    <HeroVisual
                        image={{
                            alt: t('vpos.hero.imageAlt'),
                            height: 841,
                            src: '/images/vpos_hero.webp',
                            width: 795,
                        }}
                    />
                }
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
            <VposHighlights />
            <div className="container mx-auto px-4 md:px-8">
                <LazyVposForm
                    apiUrl={env.API_URL}
                    title={t('vpos.form.title')}
                />
            </div>
            <VposCost />
            <JsonLd
                data={breadcrumbJsonLd(env, [
                    { name: t('nav.home'), path: '/' },
                    { name: t('nav.vpos'), path: '/vpos' },
                ])}
            />
        </div>
    )
}
