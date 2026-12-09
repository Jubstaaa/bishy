import { cleanup, render } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { axe } from 'vitest-axe'

import { currency, jsonLdTypes, meta, stubSiteEnv } from '@/test/fixtures'

const loadCashbacks = vi.fn()

vi.mock('@/lib/loaders', () => ({ loadCashbacks }))

const { cashbackMetadata, CashbackPage } = await import('./cashback')
const metadata = cashbackMetadata('tr')

const cashback = (discountType: 0 | 1) => ({
    ...meta,
    campaignUsageAmountType: 0,
    currency,
    darkImageUrl: {},
    description: 'd',
    discount: discountType === 0 ? 5 : 12.5,
    discountType,
    id: `n${String(discountType)}`,
    lightImageUrl: {
        large: 'https://cdn.example.com/l.webp',
        thumbnail: 'https://cdn.example.com/t.webp',
    },
    startDate: '2026-01-01T00:00:00Z',
    termsOfUse: 't',
    title: `Marka ${String(discountType)}`,
})

beforeEach(stubSiteEnv)
afterEach(() => {
    cleanup()
    vi.unstubAllEnvs()
})

describe('cashback page', () => {
    it('has one h1, the title, the canonical and FAQ plus breadcrumb data', async () => {
        loadCashbacks.mockResolvedValue([])
        const { container } = render(await CashbackPage({ locale: 'tr' }))
        expect(container.querySelectorAll('h1')).toHaveLength(1)
        expect(container.querySelector('h1')?.textContent).toBe(
            'Harcadıkça Kazandıran Cashback Kampanyaları'
        )
        expect(metadata.title).toBe('Cashback')
        expect(metadata.alternates?.canonical).toBe('/cashback')
        expect(jsonLdTypes(container)).toEqual(['FAQPage', 'BreadcrumbList'])
        await vi.waitFor(
            () => {
                expect(
                    container.querySelectorAll('h3 > button[aria-expanded]')
                ).toHaveLength(3)
            },
            { timeout: 10_000 }
        )
    })

    it('shows each campaign with its percentage or fixed discount', async () => {
        loadCashbacks.mockResolvedValue([cashback(0), cashback(1)])
        const { container } = render(await CashbackPage({ locale: 'tr' }))
        const strong = [
            ...container.querySelectorAll('#campaigns ~ ul strong'),
        ].map(node => node.textContent)
        expect(strong).toEqual(['Marka 0', '%5', 'Marka 1', '12,5 ₺'])
        expect((await axe(container)).violations).toEqual([])
    })

    it('renders an empty state for the campaigns and never throws', async () => {
        loadCashbacks.mockResolvedValue([])
        const { container } = render(await CashbackPage({ locale: 'tr' }))
        expect(
            container.querySelector('#campaigns ~ p[role="status"]')
                ?.textContent
        ).toMatch(/gösterilemiyor/)
        expect((await axe(container)).violations).toEqual([])
    })
})
