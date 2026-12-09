import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { axe } from 'vitest-axe'

import { currency, jsonLdTypes, stubSiteEnv } from '@/test/fixtures'

const loadLimits = vi.fn()

vi.mock('@/lib/loaders', () => ({ loadLimits }))

const { feesAndLimitsMetadata, FeesAndLimitsPage } =
    await import('./fees-and-limits')
const metadata = feesAndLimitsMetadata('tr')

const data = {
    fees: [
        { amount: 0, currency, description: 'Aynı gün', title: 'Havale' },
        { amount: 1.5, currency, description: 'Kart', title: 'Kart çekimi' },
    ],
    limits: [
        {
            currency,
            daily: 5000,
            description: 'd',
            monthly: 20_000,
            title: 'Standart',
        },
        {
            currency,
            daily: null,
            description: 'd',
            monthly: null,
            title: 'Sınırsız hesap',
        },
    ],
}

beforeEach(stubSiteEnv)
afterEach(() => {
    cleanup()
    vi.unstubAllEnvs()
})

describe('fees-and-limits page', () => {
    it('has the title, canonical and a breadcrumb', async () => {
        loadLimits.mockResolvedValue(data)
        const { container } = render(await FeesAndLimitsPage({ locale: 'tr' }))
        expect(container.querySelector('h1')?.textContent).toBe(
            'Ücretler ve Limitler'
        )
        expect(metadata.title).toBe('Ücretler ve Limitler')
        expect(metadata.alternates?.canonical).toBe('/fees-and-limits')
        expect(jsonLdTypes(container)).toEqual(['BreadcrumbList'])
    })

    it('names free fees and unlimited limits and shows the daily limit only when it differs', async () => {
        loadLimits.mockResolvedValue(data)
        const { container } = render(await FeesAndLimitsPage({ locale: 'tr' }))
        const fees = [
            ...container.querySelectorAll('[role="tabpanel"] li'),
        ].map(item => item.querySelector('p:last-child')?.textContent)
        expect(fees).toEqual(['Ücretsiz', '1,5 ₺'])
        fireEvent.mouseDown(
            screen.getByRole('tab', { name: 'Hesap Limitleri' })
        )
        const limits = [
            ...container.querySelectorAll('[role="tabpanel"] li'),
        ].map(item =>
            [...item.querySelectorAll('dt, dd')].map(node => node.textContent)
        )
        expect(limits).toEqual([
            ['Aylık Limit', '20.000 ₺', 'Günlük Limit', '5.000 ₺'],
            ['Aylık Limit', 'Sınırsız'],
        ])
        expect((await axe(container)).violations).toEqual([])
    })

    it('renders an empty state without crashing when the API returned nothing', async () => {
        loadLimits.mockResolvedValue({ fees: [], limits: [] })
        const { container } = render(await FeesAndLimitsPage({ locale: 'tr' }))
        expect(container.querySelector('[role="status"]')?.textContent).toMatch(
            /gösterilemiyor/
        )
        expect(container.querySelector('#fees')).toBeNull()
        expect((await axe(container)).violations).toEqual([])
    })
})
