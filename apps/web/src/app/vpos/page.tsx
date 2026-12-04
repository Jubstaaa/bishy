import type { Metadata } from 'next'
import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n'

import { JsonLd } from '@/components/seo/json-ld'
import { getEnv } from '@/env'
import { BadgeCard } from '@/features/vpos/badge-card'
import { LazyVposForm } from '@/features/vpos/lazy-vpos-form'
import { MaskIcon } from '@/features/vpos/mask-icon'
import { PosHero } from '@/features/vpos/pos-hero'
import {
    accent,
    accentOnNewLine,
    glowOnNewLine,
} from '@/features/vpos/rich-text'
import { PhotoCard, SoftCard } from '@/features/vpos/soft-card'
import { StepCards } from '@/features/vpos/step-cards'
import { SupportCard } from '@/features/vpos/support-card'
import { breadcrumbJsonLd } from '@/lib/jsonld'
import { pageMetadata } from '@/lib/metadata'

const t = getTranslator()

const STEPS = [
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
        <>
            <PosHero
                button={t('vpos.hero.button')}
                description={t('vpos.hero.description')}
                href="#form"
                image={{
                    alt: t('vpos.hero.imageAlt'),
                    height: 841,
                    src: '/images/vpos_hero.webp',
                    width: 795,
                }}
                title={t.rich('vpos.hero.title', { span: glowOnNewLine })}
            />
            <div className="container mx-auto flex flex-col gap-5 px-4 md:px-8">
                <StepCards
                    columns={4}
                    steps={STEPS.map(({ icon, key }) => ({
                        description: t(`vpos.steps.items.${key}.description`),
                        icon,
                        title: t(`vpos.steps.items.${key}.title`),
                    }))}
                />
                <div className="grid grid-cols-1 gap-5 lg:grid-cols-5">
                    <SoftCard
                        className="lg:col-span-3"
                        image={{
                            alt: t('vpos.advantages.imageAlt'),
                            height: 2525,
                            src: '/images/vpos-1.webp',
                            width: 1293,
                        }}>
                        <h2 className="text-2xl leading-tight font-semibold tracking-tight lg:text-3xl">
                            {t('vpos.advantages.title')}
                        </h2>
                        <p className="leading-relaxed text-muted-foreground">
                            {t('vpos.advantages.description')}
                        </p>
                    </SoftCard>
                    <BadgeCard
                        badge={
                            <span
                                aria-hidden
                                className="icon-[ph--shield-check-fill] size-8"
                            />
                        }
                        className="lg:col-span-2"
                        description={t('vpos.safePayment.description')}
                        title={t('vpos.safePayment.title')}
                    />
                    <SupportCard
                        description={t('vpos.communication.description')}
                        imageAlt={t('vpos.communication.imageAlt')}
                        subTitle={t.rich('vpos.communication.subTitle', {
                            span: accent,
                        })}
                        title={t('vpos.communication.title')}
                    />
                </div>
            </div>
            <div className="container mx-auto px-4 md:px-8">
                <LazyVposForm
                    apiUrl={env.API_URL}
                    title={t('vpos.form.title')}
                />
            </div>
            <div className="container mx-auto grid grid-cols-1 gap-5 px-4 md:px-8 lg:grid-cols-5">
                <BadgeCard
                    badge={
                        <MaskIcon name="bar-chart-square-down" size="size-8" />
                    }
                    className="lg:col-span-2"
                    description={t('vpos.cost.description')}
                    title={t.rich('vpos.cost.title', {
                        span: accentOnNewLine,
                    })}
                />
                <PhotoCard
                    className="lg:col-span-3"
                    image={{
                        alt: t('vpos.cost.imageAlt'),
                        position: 'object-right',
                        src: '/images/vpos-2.jpg',
                    }}
                />
            </div>
            <JsonLd
                data={breadcrumbJsonLd(env, [
                    { name: t('nav.home'), path: '/' },
                    { name: t('nav.vpos'), path: '/vpos' },
                ])}
            />
        </>
    )
}
