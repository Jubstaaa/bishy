import type { Metadata } from 'next'
import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n'

import { JsonLd } from '@/components/seo/JsonLd'
import { getEnv } from '@/env'
import { IconCards } from '@/features/about/IconCards'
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
            <section
                aria-labelledby="history"
                className="container mx-auto flex flex-col items-center justify-center gap-4 px-4 pt-20 sm:flex-row-reverse sm:gap-20 sm:px-16 md:justify-evenly md:px-0 md:py-0">
                <div className="flex flex-col items-center">
                    <h1 className="sr-only">{t('about.title')}</h1>
                    <h2
                        className="text-2xl font-semibold uppercase"
                        id="history">
                        {t('about.history.title')}
                    </h2>
                    <p className="max-w-2xl text-center text-gray-500 dark:text-default-500">
                        {t('about.history.text')}
                    </p>
                    <div className="flex flex-wrap justify-center gap-5 py-10">
                        {STATEMENTS.map(({ icon, key }) => (
                            <div className="flex items-start gap-3" key={key}>
                                <span
                                    aria-hidden
                                    className={`${icon} size-6 flex-shrink-0`}
                                />
                                <div className="flex flex-col gap-1">
                                    <h3 className="text-lg leading-none font-medium">
                                        {t(`about.${key}.title`)}
                                    </h3>
                                    <p className="max-w-xs text-gray-500 dark:text-default-500">
                                        {t(`about.${key}.text`)}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            <IconCards
                cards={VALUES.map(({ icon, key }) => ({
                    content: t(`about.values.items.${key}.description`),
                    icon,
                    title: t(`about.values.items.${key}.title`),
                }))}
                id="values"
                title={t('about.values.title')}
            />
            <IconCards
                cards={GOALS.map(({ icon, key }) => ({
                    content: t(`about.goals.items.${key}.description`),
                    icon,
                    title: t(`about.goals.items.${key}.title`),
                }))}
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
