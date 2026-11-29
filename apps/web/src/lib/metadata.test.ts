import { describe, expect, it } from 'vitest'

import { parseEnv } from '@/env'

import { indexable, pageMetadata, rootMetadata } from './metadata'

const env = (deploy: string) =>
    parseEnv({
        API_URL: 'https://api.example.com',
        DEPLOY_ENV: deploy,
        NEXT_PUBLIC_TURNSTILE_SITE_KEY: 'site',
        SITE_URL:
            deploy === 'production'
                ? 'https://bishy.com.tr'
                : 'https://testwww.bishy.com.tr',
    })

describe('rootMetadata', () => {
    it('is indexable only in production', () => {
        expect(indexable(env('production'))).toBe(true)
        expect(indexable(env('dev'))).toBe(false)
        expect(rootMetadata(env('dev')).robots).toEqual({
            follow: false,
            index: false,
        })
        expect(rootMetadata(env('production')).robots).toEqual({
            follow: true,
            index: true,
        })
    })

    it('anchors every relative url on the configured host', () => {
        expect(String(rootMetadata(env('production')).metadataBase)).toBe(
            'https://bishy.com.tr/'
        )
        expect(String(rootMetadata(env('dev')).metadataBase)).toBe(
            'https://testwww.bishy.com.tr/'
        )
    })

    it('carries a title template, Open Graph and Twitter cards', () => {
        const metadata = rootMetadata(env('production'))
        expect(metadata.title).toMatchObject({ template: '%s | Bishy' })
        expect(metadata.openGraph).toMatchObject({
            locale: 'tr_TR',
            type: 'website',
        })
        expect(metadata.twitter).toMatchObject({ card: 'summary_large_image' })
    })
})

describe('pageMetadata', () => {
    it('sets a canonical path and mirrors the title in Open Graph', () => {
        const metadata = pageMetadata({
            description: 'd',
            path: '/iletisim',
            title: 'İletişim',
        })
        expect(metadata.alternates?.canonical).toBe('/iletisim')
        expect(metadata.openGraph).toMatchObject({
            title: 'İletişim',
            url: '/iletisim',
        })
    })
})
