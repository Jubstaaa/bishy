import { cleanup, render } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'

import { Landing, type LandingData } from '@/components/Landing'
import { SiteFooter } from '@/components/SiteFooter'
import { SiteHeader } from '@/components/SiteHeader'

const currency = {
    code: 'TRY',
    id: 'c',
    isSymbolOnRight: false,
    pattern: '#',
    symbol: '₺',
    title: 'Türk Lirası',
    type: 0 as const,
}
const meta = { createDate: '2026-01-01T00:00:00Z', status: 1 as const }

const reviews: LandingData['reviews'] = [
    {
        id: 'appStore-1',
        source: 'appStore',
        text: 'Harika bir uygulama.',
        title: 'Çok iyi',
        userName: 'ayse',
    },
    {
        id: 'googlePlay-2',
        source: 'googlePlay',
        text: 'Cashback çok işime yaradı.',
        title: '',
        userName: 'mehmet',
    },
    {
        id: 'googlePlay-3',
        source: 'googlePlay',
        text: 'Hızlı ve güvenli.',
        title: '',
        userName: 'zeynep',
    },
]

const full: LandingData = {
    cashbacks: [
        {
            ...meta,
            campaignUsageAmountType: 0,
            currency,
            darkImageUrl: { small: 'https://cdn.example.com/d.webp' },
            description: 'Her alışverişte iade.',
            discount: 5,
            discountType: 0,
            id: 'n',
            lightImageUrl: {
                small: 'https://cdn.example.com/n.webp',
                thumbnail: 'https://cdn.example.com/n-thumb.webp',
            },
            startDate: '2026-01-01T00:00:00Z',
            termsOfUse: 'Koşullar',
            title: 'Nakit iade',
        },
    ],
    reviews,
}

const empty: LandingData = { cashbacks: [], reviews: [] }

function page(data: LandingData) {
    return render(
        <>
            <SiteHeader />
            <main id="main">
                <Landing data={data} />
            </main>
            <SiteFooter />
        </>
    )
}

afterEach(cleanup)

describe('Landing', () => {
    it('has one h1 and a heading per section, in order', () => {
        const { container } = page(full)
        expect(container.querySelectorAll('h1')).toHaveLength(1)
        const levels = [...container.querySelectorAll('h1,h2,h3')].map(node =>
            Number(node.tagName[1])
        )
        for (const [index, level] of levels.entries()) {
            expect(level - (levels[index - 1] ?? 1)).toBeLessThanOrEqual(1)
        }
    })

    it('gives every image an alt attribute, empty only for decorative art', () => {
        const { container } = page(full)
        const images = [...container.querySelectorAll('img')]
        expect(images.length).toBeGreaterThan(0)
        for (const image of images) {
            expect(image.hasAttribute('alt')).toBe(true)
        }
    })

    it('has landmarks and no axe violations with data', async () => {
        const { container } = page(full)
        expect(container.querySelector('header')).not.toBeNull()
        expect(container.querySelector('main')).not.toBeNull()
        expect(container.querySelector('footer')).not.toBeNull()
        expect((await axe(container)).violations).toEqual([])
    })

    it('names each cashback logo once for assistive technology and repeats them as a looping decoration', () => {
        const { container } = page(full)
        const named = [
            ...container.querySelectorAll('#cashback-strip ~ div img'),
        ].filter(logo => logo.getAttribute('alt') !== '')
        expect(named.map(logo => logo.getAttribute('alt'))).toEqual([
            'Nakit iade',
        ])
        expect(
            container.querySelectorAll('#cashback-strip ~ div ul[aria-hidden]')
        ).toHaveLength(1)
    })

    it('shows each store review once to assistive technology and repeats the rows as a decoration', () => {
        const { container } = page(full)
        const section = container.querySelector('[aria-labelledby="reviews"]')
        expect(section?.querySelector('h2')?.textContent).toBe(
            'Kullanıcılar Bishy diyor'
        )
        const readable = [
            ...(section?.querySelectorAll('ul:not([aria-hidden]) li') ?? []),
        ]
        expect(readable).toHaveLength(3)
        expect(
            section?.querySelectorAll('ul[aria-hidden]').length
        ).toBeGreaterThanOrEqual(2)
        expect(readable[0]?.textContent).toContain('Çok iyi')
        expect(readable[0]?.textContent).toContain('ayse')
        expect(readable[1]?.querySelector('h3')?.textContent).toBe('mehmet')
        expect(
            readable[1]
                ?.querySelector('[role="img"]')
                ?.getAttribute('aria-label')
        ).toBe('Google Play')
    })

    it('does not list FAQs on the home page', () => {
        const { container } = page(full)
        expect(container.querySelector('#sss')).toBeNull()
        expect(container.querySelector('details')).toBeNull()
    })

    it('links the solutions that have a page', () => {
        const { container } = page(full)
        const hrefs = [
            ...container.querySelectorAll('[aria-labelledby="solutions"] ul a'),
        ].map(link => link.getAttribute('href'))
        expect(hrefs).toEqual([
            '/pay-with-link',
            '/vpos',
            '/cashback',
            '/vpos',
            '/bishy-card',
        ])
    })

    it('keeps the static sections and drops the data sections when the API returned nothing', async () => {
        const { container } = page(empty)
        expect(container.querySelector('#cashback-strip')).toBeNull()
        expect(container.querySelector('#reviews')).toBeNull()
        expect(container.querySelector('#solutions')).not.toBeNull()
        expect(
            container.querySelectorAll('a[href^="https://apps.apple.com"]')
        ).toHaveLength(2)
        expect(container.querySelector('h1')).not.toBeNull()
        expect((await axe(container)).violations).toEqual([])
    })
})
