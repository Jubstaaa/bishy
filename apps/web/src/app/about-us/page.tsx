import type { Metadata } from 'next'
import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n'

import { DarkPanel } from '@/components/layout/dark-panel'
import { HERO_TITLE } from '@/components/layout/surfaces'
import { JsonLd } from '@/components/seo/json-ld'
import { getEnv } from '@/env'
import { IconCards } from '@/features/about/icon-cards'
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
        <>
            <DarkPanel className="-mt-8 lg:-mt-16" labelledBy="history">
                <div className="container mx-auto flex flex-col items-center gap-12 px-6 py-16 text-center md:px-12 lg:py-24">
                    <div className="flex flex-col items-center gap-6">
                        <h1 className="rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm text-white/80 backdrop-blur">
                            {t('about.title')}
                        </h1>
                        <h2 className={HERO_TITLE} id="history">
                            {t('about.history.title')}
                        </h2>
                        <p className="max-w-3xl text-base text-white/70 md:text-lg">
                            {t('about.history.text')}
                        </p>
                    </div>
                    <div className="grid w-full max-w-5xl gap-5 text-left md:grid-cols-2">
                        {STATEMENTS.map(({ icon, key }) => (
                            <div
                                className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur"
                                key={key}>
                                <span className="flex size-12 items-center justify-center rounded-2xl bg-brand shadow-[0_0_40px_-8px] shadow-brand">
                                    <span
                                        aria-hidden
                                        className={`${icon} size-6`}
                                    />
                                </span>
                                <h3 className="text-xl font-semibold">
                                    {t(`about.${key}.title`)}
                                </h3>
                                <p className="leading-relaxed text-white/70">
                                    {t(`about.${key}.text`)}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </DarkPanel>
            <IconCards
                cards={VALUES.map(({ icon, key }) => ({
                    content: t(`about.values.items.${key}.description`),
                    icon,
                    title: t(`about.values.items.${key}.title`),
                }))}
                columns="lg:grid-cols-4"
                id="values"
                title={t('about.values.title')}
            />
            <IconCards
                cards={GOALS.map(({ icon, key }) => ({
                    content: t(`about.goals.items.${key}.description`),
                    icon,
                    title: t(`about.goals.items.${key}.title`),
                }))}
                columns="lg:grid-cols-3"
                id="goals"
                title={t('about.goals.title')}
            />
            <JsonLd
                data={breadcrumbJsonLd(getEnv(), [
                    { name: t('nav.home'), path: '/' },
                    { name: t('about.title'), path: '/about-us' },
                ])}
            />
        </>
    )
}
