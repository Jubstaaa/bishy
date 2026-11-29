import { describe, expect, it } from 'vitest'

import type { Env } from '@/env'

import {
    articleJsonLd,
    breadcrumbJsonLd,
    faqPageJsonLd,
    mobileApplicationJsonLd,
    organizationJsonLd,
    serializeJsonLd,
    websiteJsonLd,
} from './jsonld'

const env: Env = {
    API_URL: 'https://api.example.com',
    ASSET_BASE_URL: 'https://assets.example.com',
    DEPLOY_ENV: 'production',
    NEXT_PUBLIC_APP_STORE_URL: undefined,
    NEXT_PUBLIC_CF_ANALYTICS_TOKEN: undefined,
    NEXT_PUBLIC_HUAWEI_URL: undefined,
    NEXT_PUBLIC_PLAY_STORE_URL: undefined,
    NEXT_PUBLIC_SAME_AS: undefined,
    NEXT_PUBLIC_TURNSTILE_SITE_KEY: 'site',
    SITE_URL: 'https://bishy.com.tr',
}

describe('serializeJsonLd', () => {
    it('escapes characters that could close the script element', () => {
        const output = serializeJsonLd({ text: '</script><script>alert(1)' })
        expect(output).not.toContain('<')
        expect(output).not.toContain('>')
        expect(JSON.parse(output)).toEqual({
            text: '</script><script>alert(1)',
        })
    })

    it('escapes ampersands and line separators', () => {
        const output = serializeJsonLd({ text: 'a&b\u2028c\u2029d' })
        expect(output).not.toMatch(/[&\u2028\u2029]/)
        expect(JSON.parse(output)).toEqual({ text: 'a&b\u2028c\u2029d' })
    })
})

describe('builders', () => {
    it('builds the organization with a logo and optional sameAs', () => {
        expect(organizationJsonLd(env)).toMatchObject({
            logo: 'https://bishy.com.tr/images/company-logo.png',
        })
        expect(organizationJsonLd(env)).not.toHaveProperty('sameAs')
        expect(
            organizationJsonLd({
                ...env,
                NEXT_PUBLIC_SAME_AS: ['https://x.com/bishy'],
            })
        ).toMatchObject({ sameAs: ['https://x.com/bishy'] })
    })

    it('builds the website in Turkish', () => {
        expect(websiteJsonLd(env)).toMatchObject({ inLanguage: 'tr-TR' })
    })

    it('emits the mobile application only when a store url is configured', () => {
        expect(mobileApplicationJsonLd(env)).toBeUndefined()
        const app = mobileApplicationJsonLd({
            ...env,
            NEXT_PUBLIC_APP_STORE_URL: 'https://apps.apple.com/app/bishy',
            NEXT_PUBLIC_PLAY_STORE_URL:
                'https://play.google.com/store/apps/details?id=bishy',
        })
        expect(app).toMatchObject({ operatingSystem: 'iOS, Android' })
    })

    it('builds the FAQ page from the Faqs data and skips an empty list', () => {
        expect(faqPageJsonLd([])).toBeUndefined()
        const page = faqPageJsonLd([
            {
                answer: 'Evet',
                createDate: '2026-01-01T00:00:00Z',
                id: '1',
                question: 'Ücretsiz mi?',
                sequence: 1,
                status: 1,
            },
        ])
        expect(page).toMatchObject({
            mainEntity: [
                {
                    '@type': 'Question',
                    'acceptedAnswer': { '@type': 'Answer', 'text': 'Evet' },
                    'name': 'Ücretsiz mi?',
                },
            ],
        })
    })

    it('numbers breadcrumb items from one with absolute urls', () => {
        expect(
            breadcrumbJsonLd(env, [
                { name: 'Ana sayfa', path: '/' },
                { name: 'İletişim', path: '/iletisim' },
            ])
        ).toMatchObject({
            itemListElement: [
                {
                    '@type': 'ListItem',
                    'item': 'https://bishy.com.tr/',
                    'name': 'Ana sayfa',
                    'position': 1,
                },
                {
                    '@type': 'ListItem',
                    'item': 'https://bishy.com.tr/iletisim',
                    'name': 'İletişim',
                    'position': 2,
                },
            ],
        })
    })

    it('builds an article that defaults the modified date', () => {
        const article = articleJsonLd(env, {
            description: 'd',
            image: 'https://bishy.com.tr/og.png',
            path: '/blog/x',
            published: '2026-11-01',
            title: 't',
        })
        expect(article).toMatchObject({
            dateModified: '2026-11-01',
            mainEntityOfPage: 'https://bishy.com.tr/blog/x',
        })
    })
})
