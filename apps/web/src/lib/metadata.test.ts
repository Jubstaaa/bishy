import { describe, expect, it } from 'vitest'

import { parseEnv } from '@/env'

import { indexable, pageMetadata, rootMetadata } from './metadata'

const env = (deploy: string) =>
    parseEnv({
        API_URL: 'https://api.example.com',
        DEPLOY_ENV: deploy,
        SITE_URL:
            deploy === 'production'
                ? 'https://bishy.com.tr'
                : 'https://test.bishy.com.tr',
    })

describe('rootMetadata', () => {
    it('is indexable only in production', () => {
        expect(indexable(env('production'))).toBe(true)
        expect(indexable(env('dev'))).toBe(false)
        expect(rootMetadata(env('dev'), 'tr').robots).toEqual({
            follow: false,
            index: false,
        })
        expect(rootMetadata(env('production'), 'tr').robots).toEqual({
            follow: true,
            index: true,
        })
    })

    it('anchors every relative url on the configured host', () => {
        expect(String(rootMetadata(env('production'), 'tr').metadataBase)).toBe(
            'https://bishy.com.tr/'
        )
        expect(String(rootMetadata(env('dev'), 'tr').metadataBase)).toBe(
            'https://test.bishy.com.tr/'
        )
    })

    it('shares the old company logo and ships the old favicon set', () => {
        const metadata = rootMetadata(env('production'), 'tr')
        expect(metadata.openGraph?.images).toEqual([
            {
                alt: 'Bishy',
                height: 486,
                url: '/images/company-logo.png',
                width: 1216,
            },
        ])
        expect(JSON.stringify(metadata.icons)).toContain(
            '/apple-touch-icon.png'
        )
        expect(JSON.stringify(metadata.icons)).toContain('/favicon-96x96.png')
    })

    it('carries a title template, Open Graph and Twitter cards', () => {
        const metadata = rootMetadata(env('production'), 'tr')
        expect(metadata.title).toMatchObject({
            default: 'Bishy',
            template: '%s | Bishy',
        })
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
            locale: 'tr',
            path: '/iletisim',
            title: 'İletişim',
        })
        expect(metadata.alternates?.canonical).toBe('/iletisim')
        expect(metadata.openGraph).toMatchObject({
            title: 'İletişim',
            url: '/iletisim',
        })
    })

    it('points a bilingual page at its English counterpart', () => {
        const metadata = pageMetadata({ locale: 'en', path: '/vpos' })
        expect(metadata.alternates).toEqual({
            canonical: '/en/vpos',
            languages: {
                'en': '/en/vpos',
                'tr': '/vpos',
                'x-default': '/vpos',
            },
        })
        expect(metadata.openGraph).toMatchObject({
            locale: 'en_US',
            url: '/en/vpos',
        })
    })

    it('lists no languages for a page that exists only in Turkish', () => {
        expect(
            pageMetadata({ locale: 'tr', path: '/kvkk' }).alternates
        ).toEqual({ canonical: '/kvkk' })
    })
})
