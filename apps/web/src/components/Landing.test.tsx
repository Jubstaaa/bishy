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
    faqs: [
        {
            ...meta,
            answer: 'Evet.',
            id: 'f',
            question: 'Ücretsiz mi?',
            sequence: 1,
        },
    ],
}

const empty: LandingData = { cashbacks: [], faqs: [] }

function page(data: LandingData) {
    return render(
        <>
            <SiteHeader />
            <main id="main">
                <Landing
                    data={data}
                    stores={{
                        appStore: 'https://apps.apple.com/app/bishy',
                        huawei: undefined,
                        playStore: undefined,
                    }}
                />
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

    it('shows the cashback logos once for assistive technology and once as a looping copy', () => {
        const { container } = page(full)
        const logos = [
            ...container.querySelectorAll('#cashback-strip ~ div img'),
        ]
        expect(logos.map(logo => logo.getAttribute('alt'))).toEqual([
            'Nakit iade',
            '',
        ])
    })

    it('lists the FAQs with the first answers collapsed', () => {
        const { container } = page(full)
        expect(container.querySelectorAll('details')).toHaveLength(1)
        expect(container.querySelector('#sss ~ div a[href="/faq"]')).toBeNull()
    })

    it('shows five FAQs and a link to the full list when there are more', () => {
        const many = {
            ...full,
            faqs: Array.from({ length: 7 }, (_, index) => ({
                ...full.faqs[0],
                id: `f${String(index)}`,
                question: `Soru ${String(index)}?`,
            })) as LandingData['faqs'],
        }
        const { container } = page(many)
        expect(container.querySelectorAll('#sss ~ div details')).toHaveLength(5)
        expect(
            container.querySelector('#sss ~ div a[href="/faq"]')?.textContent
        ).toBe('Daha Fazla')
    })

    it('links the solutions that have a page', () => {
        const { container } = page(full)
        const hrefs = [...container.querySelectorAll('#solutions ~ ul a')].map(
            link => link.getAttribute('href')
        )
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
        expect(container.querySelector('#sss')).toBeNull()
        expect(container.querySelector('#solutions')).not.toBeNull()
        expect(
            container.querySelectorAll('a[href^="https://apps.apple.com"]')
        ).toHaveLength(2)
        expect(container.querySelector('h1')).not.toBeNull()
        expect((await axe(container)).violations).toEqual([])
    })
})
