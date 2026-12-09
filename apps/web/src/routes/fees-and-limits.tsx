import type { Locale } from '@bishy/i18n'
import type { Metadata } from 'next'
import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n/catalog'

import { PageHeader } from '@/components/layout/page-header'
import { JsonLd } from '@/components/seo/json-ld'
import { getEnv } from '@/env'
import { FeesAndLimits } from '@/features/fees-and-limits/fees-and-limits'
import { breadcrumbJsonLd } from '@/lib/jsonld'
import { loadLimits } from '@/lib/loaders'
import { pageMetadata } from '@/lib/metadata'

export function feesAndLimitsMetadata(locale: Locale): Metadata {
    const t = getTranslator(locale)
    return pageMetadata({
        description: t('meta.feesDescription'),
        locale,
        path: '/fees-and-limits',
        title: t('nav.fees'),
    })
}

export async function FeesAndLimitsPage({
    locale,
}: {
    locale: Locale
}): Promise<ReactElement> {
    const t = getTranslator(locale)
    const env = getEnv()
    const data = await loadLimits(env.API_URL, locale)
    return (
        <section className="flex flex-col gap-12">
            <PageHeader title={t('fees.title')} />
            <div className="container mx-auto px-4 md:px-8">
                <FeesAndLimits data={data} locale={locale} />
            </div>
            <JsonLd
                data={breadcrumbJsonLd(env, locale, [
                    { name: t('nav.home'), path: '/' },
                    { name: t('nav.fees'), path: '/fees-and-limits' },
                ])}
            />
        </section>
    )
}
