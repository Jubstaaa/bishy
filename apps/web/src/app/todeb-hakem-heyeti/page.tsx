import type { Metadata } from 'next'
import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n'
import { FileText } from 'lucide-react'

import { JsonLd } from '@/components/JsonLd'
import { card } from '@/components/styles'
import { getEnv } from '@/env'
import { breadcrumbJsonLd } from '@/lib/jsonld'
import { pageMetadata } from '@/lib/metadata'

const t = getTranslator()

const DOCUMENTS = [
    {
        format: 'docx',
        href: '/docs/internet-sitesinde-alacak-bilgilendirme-metni-.docx',
        key: 'info',
    },
    {
        format: 'docx',
        href: '/docs/birseysel-musteri-hakem-heyetine-iliskin-esas-ve-usulleri-hakkinda-yonetmelik-.docx',
        key: 'regulation',
    },
    {
        format: 'pdf',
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
        <section className="py-12">
            <h1 className="mb-8 text-4xl font-bold">{t('hakem.title')}</h1>
            <ul aria-label={t('hakem.listLabel')} className="space-y-4">
                {DOCUMENTS.map(document => (
                    <li className={`${card.base()} p-5`} key={document.key}>
                        <a
                            className="flex items-center gap-3 font-semibold"
                            href={document.href}>
                            <FileText
                                aria-hidden
                                className="text-accent size-7 shrink-0"
                            />
                            <span>{t(`hakem.${document.key}`)}</span>
                            <span className="text-muted text-sm font-normal">
                                ({t(`hakem.${document.format}`)})
                            </span>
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
        </section>
    )
}
