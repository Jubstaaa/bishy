import type { Metadata } from 'next'
import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n'

import { ContactDetails } from '@/components/ContactDetails'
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

export default function ContactPage(): ReactElement {
    const env = getEnv()
    return (
        <div className="container relative mx-auto grid grid-cols-2 gap-6">
            <div className="flex flex-col gap-7 p-11">
                <h1 className="pb-2 text-center text-3xl font-bold">
                    {t('contact.title')}
                </h1>
                <ContactForm apiUrl={env.API_URL} />
            </div>
            <ContactDetails />
            <JsonLd
                data={breadcrumbJsonLd(env, [
                    { name: t('nav.home'), path: '/' },
                    { name: t('nav.contact'), path: '/iletisim' },
                ])}
            />
        </div>
    )
}
