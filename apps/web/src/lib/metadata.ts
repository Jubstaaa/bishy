import type { Metadata } from 'next'

import type { Env } from '@/env'

import { SITE_DESCRIPTION, SITE_NAME } from '@/config/site'

export interface PageSeo {
    description?: string
    path: string
    title?: string
}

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
        metadataBase: new URL(env.SITE_URL),
        openGraph: {
            description: SITE_DESCRIPTION,
            locale: 'tr_TR',
            siteName: SITE_NAME,
            title: SITE_NAME,
            type: 'website',
            url: '/',
        },
        robots: indexable(env)
            ? { follow: true, index: true }
            : { follow: false, index: false },
        title: {
            default: `${SITE_NAME}: çok para birimli cüzdan`,
            template: `%s | ${SITE_NAME}`,
        },
        twitter: {
            card: 'summary_large_image',
            description: SITE_DESCRIPTION,
            title: SITE_NAME,
        },
    }
}
