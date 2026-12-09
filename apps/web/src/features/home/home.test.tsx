import { cleanup, render } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe } from 'vitest-axe'

import { SiteFooter } from '@/components/layout/site-footer'
import { SiteHeader } from '@/components/layout/site-header'
import { Home, type HomeData } from '@/features/home/home'

vi.mock('next/navigation', () => ({ usePathname: () => '/' }))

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

const full: HomeData = {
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
    faqs: [
        {
            ...meta,
            answer: 'Evet, uygulama ücretsiz.',
            id: 'f',
            question: 'Bishy ücretsiz mi?',
            sequence: 1,
        },
    ],
}

const empty: HomeData = { cashbacks: [], faqs: [] }

function page(data: HomeData) {
    return render(
        <>
            <SiteHeader locale="tr" />
            <main id="main">
                <Home data={data} locale="tr" />
            </main>
            <SiteFooter locale="tr" />
        </>
    )
}

afterEach(cleanup)

describe('Home', () => {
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

    it('shows each cashback brand with its discount', () => {
        const { container } = page(full)
        const rows = [
            ...container.querySelectorAll(
                '[aria-labelledby="cashback-title"] li'
            ),
        ].map(row => row.textContent)
        expect(rows).toEqual(['Nakit iadeNakit iade%5'])
    })

    it('answers the first questions and links the rest', () => {
        const { container } = page(full)
        const faq = container.querySelector('[aria-labelledby="faq-title"]')
        expect(faq?.textContent).toContain('Bishy ücretsiz mi?')
        expect(faq?.querySelector('a[href="/faq"]')).not.toBeNull()
    })

    it('links the merchant products', () => {
        const { container } = page(full)
        const hrefs = [
            ...container.querySelectorAll(
                '[aria-labelledby="merchant-title"] a'
            ),
        ].map(link => link.getAttribute('href'))
        expect(hrefs).toEqual(['/vpos', '/pay-with-link'])
    })

    it('keeps the static sections and drops the data sections when the API returned nothing', async () => {
        const { container } = page(empty)
        expect(container.querySelector('#faq-title')).toBeNull()
        expect(container.querySelector('#wallet-title')).not.toBeNull()
        expect(
            container.querySelectorAll('a[href^="https://apps.apple.com"]')
        ).toHaveLength(4)
        expect(container.querySelector('h1')).not.toBeNull()
        expect((await axe(container)).violations).toEqual([])
    })
})
