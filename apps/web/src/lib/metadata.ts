import type { Metadata } from 'next'

import type { Env } from '@/env'

import {
    LOGO_PATH,
    LOGO_SIZE,
    SITE_DESCRIPTION,
    SITE_NAME,
} from '@/config/site'

export interface PageSeo {
    description?: string
    path: string
    title?: string
}

const SHARE_IMAGE = { ...LOGO_SIZE, alt: SITE_NAME, url: LOGO_PATH }

export function indexable(env: Pick<Env, 'DEPLOY_ENV'>): boolean {
    return env.DEPLOY_ENV === 'production'
}

export function pageMetadata({ description, path, title }: PageSeo): Metadata {
    return {
        alternates: { canonical: path },
        ...(description ? { description } : {}),
        openGraph: {
            ...(description ? { description } : {}),
            ...(title ? { title } : {}),
            images: [SHARE_IMAGE],
            locale: 'tr_TR',
            siteName: SITE_NAME,
            type: 'website',
            url: path,
        },
        ...(title ? { title } : {}),
    }
}

export function rootMetadata(env: Env): Metadata {
    return {
        alternates: { canonical: '/' },
        applicationName: SITE_NAME,
        description: SITE_DESCRIPTION,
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
            description: SITE_DESCRIPTION,
            images: [SHARE_IMAGE],
            locale: 'tr_TR',
            siteName: SITE_NAME,
            title: SITE_NAME,
            type: 'website',
            url: '/',
        },
        robots: indexable(env)
            ? { follow: true, index: true }
            : { follow: false, index: false },
        title: { default: SITE_NAME, template: `%s | ${SITE_NAME}` },
        twitter: {
            card: 'summary_large_image',
            description: SITE_DESCRIPTION,
            images: [SHARE_IMAGE],
            title: SITE_NAME,
        },
    }
}
