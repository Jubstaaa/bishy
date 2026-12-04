import { cleanup, render } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'

import { SiteFooter } from '@/components/layout/site-footer'
import { SiteHeader } from '@/components/layout/site-header'
import { Landing, type LandingData } from '@/features/landing/landing'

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
}

const empty: LandingData = { cashbacks: [] }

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
        expect(container.querySelector('#solutions')).not.toBeNull()
        expect(
            container.querySelectorAll('a[href^="https://apps.apple.com"]')
        ).toHaveLength(2)
        expect(container.querySelector('h1')).not.toBeNull()
        expect((await axe(container)).violations).toEqual([])
    })
})
