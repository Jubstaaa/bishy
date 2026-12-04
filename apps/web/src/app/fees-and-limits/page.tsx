import type { Metadata } from 'next'
import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n'

import { PageHeader } from '@/components/layout/page-header'
import { JsonLd } from '@/components/seo/json-ld'
import { getEnv } from '@/env'
import { FeesAndLimits } from '@/features/fees-and-limits/fees-and-limits'
import { loadLimits } from '@/features/landing/loaders'
import { breadcrumbJsonLd } from '@/lib/jsonld'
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
        <section className="flex flex-col gap-12">
            <PageHeader title={t('fees.title')} />
            <div className="container mx-auto px-4 md:px-8">
                <FeesAndLimits data={data} />
            </div>
            <JsonLd
                data={breadcrumbJsonLd(env, [
                    { name: t('nav.home'), path: '/' },
                    { name: t('nav.fees'), path: '/fees-and-limits' },
                ])}
            />
        </section>
    )
}
