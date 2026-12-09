import type { Locale } from '@bishy/i18n'
import type { Metadata } from 'next'

import type { Env } from '@/env'

import { isBilingual, localePath } from '@/i18n/locale-path'
import { LOGO_PATH, LOGO_SIZE, SITE_NAME, siteDescription } from '@/site/site'

export interface PageSeo {
    description?: string
    locale: Locale
    path: string
    title?: string
}

const SHARE_IMAGE = { ...LOGO_SIZE, alt: SITE_NAME, url: LOGO_PATH }

const OPEN_GRAPH_LOCALE: Record<Locale, string> = { en: 'en_US', tr: 'tr_TR' }

export function indexable(env: Pick<Env, 'DEPLOY_ENV'>): boolean {
    return env.DEPLOY_ENV === 'production'
}

export function pageMetadata({
    description,
    locale,
    path,
    title,
}: PageSeo): Metadata {
    const url = localePath(locale, path)
    const languages = languageAlternates(path)
    return {
        alternates: { canonical: url, ...(languages ? { languages } : {}) },
        ...(description ? { description } : {}),
        openGraph: {
            ...(description ? { description } : {}),
            ...(title ? { title } : {}),
            images: [SHARE_IMAGE],
            locale: OPEN_GRAPH_LOCALE[locale],
            siteName: SITE_NAME,
            type: 'website',
            url,
        },
        ...(title ? { title } : {}),
    }
}

export function rootMetadata(env: Env, locale: Locale): Metadata {
    const description = siteDescription(locale)
    const url = localePath(locale, '/')
    return {
        alternates: {
            canonical: url,
            languages: languageAlternates('/'),
        },
        applicationName: SITE_NAME,
        description,
        icons: [
            {
                rel: 'icon',
                sizes: '96x96',
                type: 'image/png',
                url: '/favicon-96x96.png',
            },
            {
                rel: 'apple-touch-icon',
                sizes: '180x180',
                url: '/apple-touch-icon.png',
            },
        ],
        metadataBase: new URL(env.SITE_URL),
        openGraph: {
            description,
            images: [SHARE_IMAGE],
            locale: OPEN_GRAPH_LOCALE[locale],
            siteName: SITE_NAME,
            title: SITE_NAME,
            type: 'website',
            url,
        },
        robots: indexable(env)
            ? { follow: true, index: true }
            : { follow: false, index: false },
        title: { default: SITE_NAME, template: `%s | ${SITE_NAME}` },
        twitter: {
            card: 'summary_large_image',
            description,
            images: [SHARE_IMAGE],
            title: SITE_NAME,
        },
    }
}

function languageAlternates(path: string): Record<string, string> | undefined {
    return isBilingual(path)
        ? {
              'en': localePath('en', path),
              'tr': path,
              'x-default': path,
          }
        : undefined
}
