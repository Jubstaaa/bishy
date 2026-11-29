import type { MetadataRoute } from 'next'

import { legalDocuments } from '@bishy/content/slugs'

export interface SiteRoute {
    changeFrequency: NonNullable<
        MetadataRoute.Sitemap[number]['changeFrequency']
    >
    label: string
    path: string
    priority: number
}

export const SITE_NAME = 'Bishy'
export const SITE_DESCRIPTION =
    'Bishy ile TL, dolar, euro ve daha fazlası için tek bir cüzdan ve kart.'

export const ROUTES: readonly SiteRoute[] = [
    { changeFrequency: 'daily', label: 'Ana sayfa', path: '/', priority: 1 },
    {
        changeFrequency: 'yearly',
        label: 'İletişim',
        path: '/iletisim',
        priority: 0.6,
    },
    ...legalDocuments.map((document): SiteRoute => ({
        changeFrequency: 'yearly',
        label: document.title,
        path: `/${document.slug}`,
        priority: 0.3,
    })),
]
