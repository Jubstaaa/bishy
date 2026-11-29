import type { Metadata } from 'next'
import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n'

import { Statement } from '@/components/about/Statement'
import { InfoCards } from '@/components/InfoCards'
import { JsonLd } from '@/components/JsonLd'
import { getEnv } from '@/env'
import { breadcrumbJsonLd } from '@/lib/jsonld'
import { pageMetadata } from '@/lib/metadata'

const t = getTranslator()

const VALUES = ['reliability', 'innovation', 'userFocus', 'security'] as const
const GOALS = [
    'sector',
    'technology',
    'expansion',
    'security',
    'experience',
    'partnerships',
] as const

export const metadata: Metadata = pageMetadata({
    description: t('about.history.text'),
    path: '/about-us',
    title: t('about.title'),
})

export default function AboutPage(): ReactElement {
    return (
        <>
            <section aria-labelledby="history" className="py-12">
                <h1 className="mb-8 text-4xl font-bold">{t('about.title')}</h1>
                <h2 className="mb-3 text-2xl font-semibold" id="history">
                    {t('about.history.title')}
                </h2>
                <p className="text-muted mb-8 leading-7">
                    {t('about.history.text')}
                </p>
                <div className="grid gap-6 md:grid-cols-2">
                    <Statement
                        text={t('about.mission.text')}
                        title={t('about.mission.title')}
                    />
                    <Statement
                        text={t('about.vision.text')}
                        title={t('about.vision.title')}
                    />
                </div>
            </section>
            <InfoCards
                heading={t('about.values.title')}
                id="values"
                items={VALUES.map(key => ({
                    description: t(`about.values.items.${key}.description`),
                    title: t(`about.values.items.${key}.title`),
                }))}
            />
            <InfoCards
                heading={t('about.goals.title')}
                id="goals"
                items={GOALS.map(key => ({
                    description: t(`about.goals.items.${key}.description`),
                    title: t(`about.goals.items.${key}.title`),
                }))}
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
