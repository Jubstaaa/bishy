import type { Metadata } from 'next'
import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n'

import { JsonLd } from '@/components/JsonLd'
import { Faqs } from '@/components/landing/Faqs'
import { getEnv } from '@/env'
import { breadcrumbJsonLd, faqPageJsonLd } from '@/lib/jsonld'
import { loadFaqs } from '@/lib/landing'
import { pageMetadata } from '@/lib/metadata'

export const revalidate = 3600

const t = getTranslator()

export const metadata: Metadata = pageMetadata({
    description: t('meta.faqDescription'),
    path: '/faq',
    title: t('nav.faq'),
})

export default async function FaqPage(): Promise<ReactElement> {
    const env = getEnv()
    const faqs = await loadFaqs(env.API_URL)
    const faqJsonLd = faqPageJsonLd(faqs)
    return (
        <section className="py-12">
            <h1 className="mb-8 text-3xl font-semibold">{t('faq.title')}</h1>
            {faqs.length === 0 ? (
                <p className="text-muted py-12 text-center" role="status">
                    {t('faq.empty')}
                </p>
            ) : (
                <Faqs faqs={faqs} />
            )}
            {faqJsonLd ? <JsonLd data={faqJsonLd} /> : null}
            <JsonLd
                data={breadcrumbJsonLd(env, [
                    { name: t('nav.home'), path: '/' },
                    { name: t('nav.faq'), path: '/faq' },
                ])}
            />
        </section>
    )
}
