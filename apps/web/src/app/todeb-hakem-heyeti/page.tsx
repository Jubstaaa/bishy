import type { Metadata } from 'next'
import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n'

import { JsonLd } from '@/components/seo/JsonLd'
import { getEnv } from '@/env'
import { breadcrumbJsonLd } from '@/lib/jsonld'
import { pageMetadata } from '@/lib/metadata'

const t = getTranslator()

const DOCUMENTS = [
    {
        href: '/docs/internet-sitesinde-alacak-bilgilendirme-metni-.docx',
        key: 'info',
    },
    {
        href: '/docs/birseysel-musteri-hakem-heyetine-iliskin-esas-ve-usulleri-hakkinda-yonetmelik-.docx',
        key: 'regulation',
    },
    {
        href: '/docs/hakem-heyeti-brosur.pdf',
        key: 'brochure',
    },
] as const

export const metadata: Metadata = pageMetadata({
    description: t('meta.hakemDescription'),
    path: '/todeb-hakem-heyeti',
    title: t('nav.hakem'),
})

export default function ArbitrationBoardPage(): ReactElement {
    const env = getEnv()
    return (
        <div className="container mx-auto px-4 lg:px-0">
            <div className="mb-12">
                <h1 className="text-ui-primary mb-4 text-4xl font-bold">
                    {t('hakem.title')}
                </h1>
            </div>
            <ul
                aria-label={t('hakem.listLabel')}
                className="flex flex-col gap-6 font-semibold">
                {DOCUMENTS.map(document => (
                    <li key={document.key}>
                        <a
                            className="flex items-center gap-1"
                            href={document.href}>
                            <span
                                aria-hidden
                                className="icon-[mdi--file-document] text-brand-secondary size-7"
                            />
                            {t(`hakem.${document.key}`)}
                        </a>
                    </li>
                ))}
            </ul>
            <JsonLd
                data={breadcrumbJsonLd(env, [
                    { name: t('nav.home'), path: '/' },
                    { name: t('nav.hakem'), path: '/todeb-hakem-heyeti' },
                ])}
            />
        </div>
    )
}
