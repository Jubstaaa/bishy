import type { Locale } from '@bishy/i18n'
import type { Metadata } from 'next'
import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n/catalog'

import { AuroraSection } from '@/components/effects/aurora-section'
import { JsonLd } from '@/components/seo/json-ld'
import { getEnv } from '@/env'
import { Faqs } from '@/features/faq/faqs'
import { breadcrumbJsonLd, faqPageJsonLd } from '@/lib/jsonld'
import { loadFaqs } from '@/lib/loaders'
import { pageMetadata } from '@/lib/metadata'

export function faqMetadata(locale: Locale): Metadata {
    const t = getTranslator(locale)
    return pageMetadata({
        description: t('meta.faqDescription'),
        locale,
        path: '/faq',
        title: t('nav.faq'),
    })
}

export async function FaqPage({
    locale,
}: {
    locale: Locale
}): Promise<ReactElement> {
    const t = getTranslator(locale)
    const env = getEnv()
    const faqs = await loadFaqs(env.API_URL, locale)
    const faqJsonLd = faqPageJsonLd(faqs)
    return (
        <AuroraSection as="div">
            {faqs.length === 0 ? (
                <p
                    className="py-12 text-center text-muted-foreground"
                    role="status">
                    {t('faq.empty')}
                </p>
            ) : (
                <>
                    <h1 className="sr-only">{t('faq.title')}</h1>
                    <Faqs faqs={faqs} locale={locale} />
                </>
            )}
            {faqJsonLd ? <JsonLd data={faqJsonLd} /> : null}
            <JsonLd
                data={breadcrumbJsonLd(env, locale, [
                    { name: t('nav.home'), path: '/' },
                    { name: t('nav.faq'), path: '/faq' },
                ])}
            />
        </AuroraSection>
    )
}
