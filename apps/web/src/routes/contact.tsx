import type { Locale } from '@bishy/i18n'
import type { Metadata } from 'next'
import type { ReactElement } from 'react'

import { getMessages, getTranslator } from '@bishy/i18n/catalog'

import { AuroraSection } from '@/components/effects/aurora-section'
import { GLASS_PANEL } from '@/components/layout/surfaces'
import { JsonLd } from '@/components/seo/json-ld'
import { getEnv } from '@/env'
import { ContactDetails } from '@/features/contact/contact-details'
import { ContactForm } from '@/features/contact/contact-form'
import { breadcrumbJsonLd } from '@/lib/jsonld'
import { pageMetadata } from '@/lib/metadata'

export function contactMetadata(locale: Locale): Metadata {
    const t = getTranslator(locale)
    return pageMetadata({
        description: t('meta.contactDescription'),
        locale,
        path: '/iletisim',
        title: t('nav.contact'),
    })
}

export function ContactPage({ locale }: { locale: Locale }): ReactElement {
    const t = getTranslator(locale)
    const env = getEnv()
    return (
        <AuroraSection as="div">
            <div className="container mx-auto grid grid-cols-1 gap-5 px-4 md:px-8 lg:grid-cols-[1.5fr_1fr]">
                <div
                    className={`${GLASS_PANEL} flex flex-col gap-8 p-6 md:p-10`}>
                    <h1 className="text-3xl font-semibold tracking-tight lg:text-4xl">
                        {t('contact.title')}
                    </h1>
                    <ContactForm
                        apiUrl={env.API_URL}
                        messages={getMessages(locale).contact}
                    />
                </div>
                <ContactDetails locale={locale} />
                <JsonLd
                    data={breadcrumbJsonLd(env, locale, [
                        { name: t('nav.home'), path: '/' },
                        { name: t('nav.contact'), path: '/iletisim' },
                    ])}
                />
            </div>
        </AuroraSection>
    )
}
