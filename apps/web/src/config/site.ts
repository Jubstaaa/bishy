import type { MetadataRoute } from 'next'

import { legalDocuments } from '@bishy/content/slugs'
import { getTranslator } from '@bishy/i18n'

export interface SiteRoute {
    changeFrequency: NonNullable<
        MetadataRoute.Sitemap[number]['changeFrequency']
    >
    path: string
    priority: number
}

const t = getTranslator()

export const SITE_NAME = t('meta.title')
export const SITE_DESCRIPTION = t('meta.description')
export const LOGO_PATH = '/images/company-logo.png'
export const HEADER_LOGO_PATH = '/images/company-logo.webp'
export const LOGO_SIZE = { height: 486, width: 1216 } as const

export const ROUTES: readonly SiteRoute[] = [
    { changeFrequency: 'daily', path: '/', priority: 1 },
    { changeFrequency: 'yearly', path: '/iletisim', priority: 0.6 },
    ...legalDocuments.map((document): SiteRoute => ({
        changeFrequency: 'yearly',
        path: `/${document.slug}`,
        priority: 0.3,
    })),
]
