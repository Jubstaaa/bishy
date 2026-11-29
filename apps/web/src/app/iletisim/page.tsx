import type { Metadata } from 'next'
import type { ReactElement } from 'react'

import { pageLoaders } from '@bishy/content'
import { getTranslator } from '@bishy/i18n'

import { ContactForm } from '@/components/ContactForm'
import { JsonLd } from '@/components/JsonLd'
import { getEnv } from '@/env'
import { breadcrumbJsonLd } from '@/lib/jsonld'
import { pageMetadata } from '@/lib/metadata'

const t = getTranslator()

export const metadata: Metadata = pageMetadata({
    description: t('meta.contactDescription'),
    path: '/iletisim',
    title: t('nav.contact'),
})

export default async function ContactPage(): Promise<ReactElement> {
    const env = getEnv()
    const { default: Contact } = await pageLoaders.contact()
    return (
        <section className="py-12">
            <h1 className="mb-6 text-3xl font-bold">{t('contact.title')}</h1>
            <ContactForm siteKey={env.NEXT_PUBLIC_TURNSTILE_SITE_KEY} />
            <div className="mt-12">
                <Contact />
            </div>
            <JsonLd
                data={breadcrumbJsonLd(env, [
                    { name: t('nav.home'), path: '/' },
                    { name: t('nav.contact'), path: '/iletisim' },
                ])}
            />
        </section>
    )
}
