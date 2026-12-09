import type { Locale } from '@bishy/i18n'
import type { MetadataRoute } from 'next'

import {
    blogPosts,
    type DocumentEntry,
    legalDocuments,
    pressReleases,
    socialResponsibilityProjects,
} from '@bishy/content/slugs'
import { getTranslator } from '@bishy/i18n/catalog'

export interface SiteRoute {
    changeFrequency: NonNullable<
        MetadataRoute.Sitemap[number]['changeFrequency']
    >
    path: string
    priority: number
}

export const SITE_NAME = getTranslator()('meta.title')

export function siteDescription(locale: Locale): string {
    return getTranslator(locale)('meta.description')
}
export const LOGO_PATH = '/images/company-logo.png'
export const HEADER_LOGO_PATH = '/images/company-logo.webp'
export const LOGO_SIZE = { height: 486, width: 1216 } as const

function postRoutes(
    base: string,
    entries: readonly DocumentEntry[]
): SiteRoute[] {
    return entries.map(entry => ({
        changeFrequency: 'monthly',
        path: `${base}/${entry.slug}`,
        priority: 0.5,
    }))
}

export const ROUTES: readonly SiteRoute[] = [
    { changeFrequency: 'daily', path: '/', priority: 1 },
    { changeFrequency: 'yearly', path: '/about-us', priority: 0.6 },
    { changeFrequency: 'yearly', path: '/iletisim', priority: 0.6 },
    { changeFrequency: 'weekly', path: '/cashback', priority: 0.8 },
    { changeFrequency: 'weekly', path: '/bishy-card', priority: 0.8 },
    { changeFrequency: 'weekly', path: '/fees-and-limits', priority: 0.7 },
    { changeFrequency: 'weekly', path: '/vpos', priority: 0.8 },
    { changeFrequency: 'weekly', path: '/pay-with-link', priority: 0.7 },
    { changeFrequency: 'weekly', path: '/faq', priority: 0.7 },
    { changeFrequency: 'yearly', path: '/todeb-hakem-heyeti', priority: 0.3 },
    { changeFrequency: 'weekly', path: '/blogs', priority: 0.5 },
    { changeFrequency: 'weekly', path: '/press-releases', priority: 0.5 },
    {
        changeFrequency: 'weekly',
        path: '/social-responsibility-projects',
        priority: 0.5,
    },
    ...postRoutes('/blogs', blogPosts),
    ...postRoutes('/press-releases', pressReleases),
    ...postRoutes(
        '/social-responsibility-projects',
        socialResponsibilityProjects
    ),
    ...legalDocuments.map((document): SiteRoute => ({
        changeFrequency: 'yearly',
        path: `/${document.slug}`,
        priority: 0.3,
    })),
]
