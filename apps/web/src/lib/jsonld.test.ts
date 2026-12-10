import { describe, expect, it } from 'vitest'

import type { Env } from '@/env'

import { SITE_SETTINGS } from '@/site/site-settings'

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
    CF_IMAGE_DELIVERY: false,
    DEPLOY_ENV: 'production',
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
    it('builds the organization with a logo and the social profiles of the site settings', () => {
        expect(organizationJsonLd(env)).toMatchObject({
            logo: 'https://bishy.com.tr/images/company-logo.png',
            sameAs: SITE_SETTINGS.socialProfiles.map(profile => profile.url),
        })
    })

    it('builds the website in the language of the page', () => {
        expect(websiteJsonLd(env, 'tr')).toMatchObject({ inLanguage: 'tr-TR' })
        expect(websiteJsonLd(env, 'en')).toMatchObject({
            inLanguage: 'en-US',
            url: 'https://bishy.com.tr/en',
        })
    })

    it('builds the mobile application from the store links of the site settings', () => {
        expect(mobileApplicationJsonLd()).toMatchObject({
            downloadUrl: [
                SITE_SETTINGS.stores.appStore,
                SITE_SETTINGS.stores.playStore,
            ],
            operatingSystem: 'iOS, Android',
        })
    })

    it('builds the FAQ page from the Faqs data and skips an empty list', () => {
        expect(faqPageJsonLd([])).toBeUndefined()
        const page = faqPageJsonLd([
            { answer: 'Evet', question: 'Ücretsiz mi?' },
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
            breadcrumbJsonLd(env, 'tr', [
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
