import type { Metadata } from 'next'
import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n'

import { AuroraSection } from '@/components/effects/aurora-section'
import { SpotlightCard } from '@/components/effects/spotlight-card'
import { HERO_TITLE } from '@/components/layout/surfaces'
import { JsonLd } from '@/components/seo/json-ld'
import { getEnv } from '@/env'
import { IconFeatureGrid } from '@/features/product/icon-feature-grid'
import { breadcrumbJsonLd } from '@/lib/jsonld'
import { pageMetadata } from '@/lib/metadata'

const t = getTranslator()

const VALUES = [
    { icon: 'icon-[mdi--shield-check-outline]', key: 'reliability' },
    { icon: 'icon-[mdi--lightbulb-on-outline]', key: 'innovation' },
    { icon: 'icon-[mdi--account-heart-outline]', key: 'userFocus' },
    { icon: 'icon-[mdi--lock-outline]', key: 'security' },
] as const
const GOALS = [
    { icon: 'icon-[mdi--domain]', key: 'sector' },
    { icon: 'icon-[mdi--lightbulb-on-outline]', key: 'technology' },
    { icon: 'icon-[mdi--earth]', key: 'expansion' },
    { icon: 'icon-[mdi--shield-check-outline]', key: 'security' },
    { icon: 'icon-[mdi--account-heart-outline]', key: 'experience' },
    { icon: 'icon-[mdi--handshake-outline]', key: 'partnerships' },
] as const
const STATEMENTS = [
    { icon: 'icon-[gravity-ui--target-dart]', key: 'mission' },
    { icon: 'icon-[gravity-ui--bulb]', key: 'vision' },
] as const

export const metadata: Metadata = pageMetadata({
    description: t('about.history.text'),
    path: '/about-us',
    title: t('about.title'),
})

export default function AboutPage(): ReactElement {
    return (
        <div className="flex flex-col gap-24 pb-8 md:gap-32">
            <AuroraSection floor labelledBy="history">
                <div className="container mx-auto flex flex-col items-center gap-14 px-6 pb-20 text-center md:px-12 lg:pb-28">
                    <div className="flex flex-col items-center gap-6">
                        <h1 className="rounded-full border border-glow/25 bg-glow/10 px-4 py-1.5 text-sm text-foreground/90 backdrop-blur">
                            {t('about.title')}
                        </h1>
                        <h2 className={HERO_TITLE} id="history">
                            {t('about.history.title')}
                        </h2>
                        <p className="max-w-3xl text-lg leading-relaxed text-muted-foreground">
                            {t('about.history.text')}
                        </p>
                    </div>
                    <div className="grid w-full max-w-5xl gap-5 text-left md:grid-cols-2">
                        {STATEMENTS.map(({ icon, key }) => (
                            <SpotlightCard className="gap-4 p-8" key={key}>
                                <span className="flex size-12 items-center justify-center rounded-2xl bg-brand shadow-[0_0_40px_-8px] shadow-brand">
                                    <span
                                        aria-hidden
                                        className={`${icon} size-6`}
                                    />
                                </span>
                                <h3 className="text-xl font-semibold">
                                    {t(`about.${key}.title`)}
                                </h3>
                                <p className="leading-relaxed text-muted-foreground">
                                    {t(`about.${key}.text`)}
                                </p>
                            </SpotlightCard>
                        ))}
                    </div>
                </div>
            </AuroraSection>
            <IconFeatureGrid
                heading={t('about.values.title')}
                id="values"
                items={VALUES.map(({ icon, key }) => ({
                    description: t(`about.values.items.${key}.description`),
                    icon,
                    title: t(`about.values.items.${key}.title`),
                }))}
            />
            <IconFeatureGrid
                heading={t('about.goals.title')}
                id="goals"
                items={GOALS.map(({ icon, key }) => ({
                    description: t(`about.goals.items.${key}.description`),
                    icon,
                    title: t(`about.goals.items.${key}.title`),
                }))}
            />
            <JsonLd
                data={breadcrumbJsonLd(getEnv(), [
                    { name: t('nav.home'), path: '/' },
                    { name: t('about.title'), path: '/about-us' },
                ])}
            />
        </div>
    )
}
