import type { Locale } from '@bishy/i18n'
import type { Metadata } from 'next'
import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n/catalog'

import { PageHeader } from '@/components/layout/page-header'
import { SURFACE_CARD } from '@/components/layout/surfaces'
import { JsonLd } from '@/components/seo/json-ld'
import { getEnv } from '@/env'
import { breadcrumbJsonLd } from '@/lib/jsonld'
import { pageMetadata } from '@/lib/metadata'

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

export function arbitrationBoardMetadata(locale: Locale): Metadata {
    const t = getTranslator(locale)
    return pageMetadata({
        description: t('meta.hakemDescription'),
        locale,
        path: '/todeb-hakem-heyeti',
        title: t('nav.hakem'),
    })
}

export function ArbitrationBoardPage({
    locale,
}: {
    locale: Locale
}): ReactElement {
    const t = getTranslator(locale)
    const env = getEnv()
    return (
        <div className="flex flex-col gap-12">
            <PageHeader title={t('hakem.title')} />
            <ul
                aria-label={t('hakem.listLabel')}
                className="container mx-auto grid max-w-4xl grid-cols-1 gap-4 px-4 md:px-8">
                {DOCUMENTS.map(document => (
                    <li key={document.key}>
                        <a
                            className={`${SURFACE_CARD} flex-row items-center gap-4 p-5 font-semibold`}
                            href={document.href}>
                            <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                                <span
                                    aria-hidden
                                    className="icon-[mdi--file-document] size-6"
                                />
                            </span>
                            {t(`hakem.${document.key}`)}
                            <span
                                aria-hidden
                                className="ml-auto icon-[lucide--download] size-5 shrink-0 text-muted-foreground transition-colors group-hover:text-primary"
                            />
                        </a>
                    </li>
                ))}
            </ul>
            <JsonLd
                data={breadcrumbJsonLd(env, locale, [
                    { name: t('nav.home'), path: '/' },
                    { name: t('nav.hakem'), path: '/todeb-hakem-heyeti' },
                ])}
            />
        </div>
    )
}
