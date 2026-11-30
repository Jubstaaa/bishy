import type { Metadata } from 'next'
import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n'

import { FeesAndLimits } from '@/components/fees/FeesAndLimits'
import { JsonLd } from '@/components/JsonLd'
import { getEnv } from '@/env'
import { breadcrumbJsonLd } from '@/lib/jsonld'
import { loadLimits } from '@/lib/landing'
import { pageMetadata } from '@/lib/metadata'

const t = getTranslator()

export const metadata: Metadata = pageMetadata({
    description: t('meta.feesDescription'),
    path: '/fees-and-limits',
    title: t('nav.fees'),
})

export default async function FeesAndLimitsPage(): Promise<ReactElement> {
    const env = getEnv()
    const data = await loadLimits(env.API_URL)
    return (
        <section className="container relative mx-auto">
            <h1 className="sr-only">{t('fees.title')}</h1>
            <FeesAndLimits data={data} />
            <JsonLd
                data={breadcrumbJsonLd(env, [
                    { name: t('nav.home'), path: '/' },
                    { name: t('nav.fees'), path: '/fees-and-limits' },
                ])}
            />
        </section>
    )
}
