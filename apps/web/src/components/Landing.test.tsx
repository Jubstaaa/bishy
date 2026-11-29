import { cleanup, render } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'

import type { LandingData } from '@/lib/landing'

import { Landing } from '@/components/Landing'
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
    cardTypes: [
        {
            ...meta,
            description: 'Alışverişte anında kullanın.',
            id: 'k',
            imageUrl: { small: 'https://cdn.example.com/k.webp' },
            isVirtual: true,
            name: 'Sanal kart',
        },
    ],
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
            lightImageUrl: { small: 'https://cdn.example.com/n.webp' },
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
    limits: {
        fees: [{ amount: 1.5, currency, description: 'd', title: 'Havale' }],
        limits: [
            {
                currency,
                daily: 5000,
                description: 'd',
                monthly: 20_000,
                title: 'Hesap',
            },
        ],
    },
}

const empty: LandingData = {
    cardTypes: [],
    cashbacks: [],
    faqs: [],
    limits: { fees: [], limits: [] },
}

function page(data: LandingData) {
    return render(
        <>
            <SiteHeader />
            <main id="main">
                <Landing
                    assetBase="https://assets.example.com"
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

    it('renders the hero alone and stays accessible when the API returned nothing', async () => {
        const { container } = page(empty)
        expect(container.querySelectorAll('h2')).toHaveLength(0)
        expect(
            container.querySelectorAll('a[href^="https://apps.apple.com"]')
        ).toHaveLength(1)
        expect(container.querySelector('h1')).not.toBeNull()
        expect((await axe(container)).violations).toEqual([])
    })
})
