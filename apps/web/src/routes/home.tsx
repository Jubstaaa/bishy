import type { Locale } from '@bishy/i18n'
import type { Metadata } from 'next'
import type { ReactElement } from 'react'

import { JsonLd } from '@/components/seo/json-ld'
import { getEnv } from '@/env'
import { Home } from '@/features/home/home'
import { mobileApplicationJsonLd } from '@/lib/jsonld'
import { loadCashbacks, loadFaqs } from '@/lib/loaders'
import { pageMetadata } from '@/lib/metadata'

export function homeMetadata(locale: Locale): Metadata {
    return pageMetadata({
        locale,
        path: '/',
    })
}

export async function HomePage({
    locale,
}: {
    locale: Locale
}): Promise<ReactElement> {
    const env = getEnv()
    const [cashbacks, faqs] = await Promise.all([
        loadCashbacks(env.API_URL, locale),
        loadFaqs(env.API_URL, locale),
    ])
    return (
        <>
            <Home data={{ cashbacks, faqs }} locale={locale} />
            <JsonLd data={mobileApplicationJsonLd()} />
        </>
    )
}
