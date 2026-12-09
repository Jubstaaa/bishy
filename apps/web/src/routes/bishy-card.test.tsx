import { cleanup, render } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { axe } from 'vitest-axe'

import { jsonLdTypes, meta, stubSiteEnv } from '@/test/fixtures'

const loadCardTypes = vi.fn()

vi.mock('@/lib/loaders', () => ({ loadCardTypes }))

const { bishyCardMetadata, BishyCardPage } = await import('./bishy-card')
const metadata = bishyCardMetadata('tr')

const cardType = (id: string, large: null | string) => ({
    ...meta,
    description: `${id} açıklaması`,
    id,
    imageUrl: { large, small: 'https://cdn.example.com/s.webp' },
    isVirtual: id === 'sanal',
    name: id,
})

beforeEach(stubSiteEnv)
afterEach(() => {
    cleanup()
    vi.unstubAllEnvs()
})

describe('bishy-card page', () => {
    it('has the title, canonical and a breadcrumb', async () => {
        loadCardTypes.mockResolvedValue([])
        const { container } = render(await BishyCardPage({ locale: 'tr' }))
        expect(
            container.querySelector('h1')?.textContent.replaceAll('\n', ' ')
        ).toBe('Bishy Kartın güzel günlerde harcaman için')
        expect(metadata.title).toBe('Bishy Kart')
        expect(metadata.alternates?.canonical).toBe('/bishy-card')
        expect(jsonLdTypes(container)).toEqual(['BreadcrumbList'])
    })

    it('lists the card types that have a large image', async () => {
        loadCardTypes.mockResolvedValue([
            cardType('sanal', 'https://cdn.example.com/a.webp'),
            cardType('eski', null),
        ])
        const { container } = render(await BishyCardPage({ locale: 'tr' }))
        const names = [...container.querySelectorAll('h2')].map(
            node => node.textContent
        )
        expect(names).toEqual(['sanal'])
        expect((await axe(container)).violations).toEqual([])
    })

    it('shows an empty state instead of failing when there is no data', async () => {
        loadCardTypes.mockResolvedValue([])
        const { container } = render(await BishyCardPage({ locale: 'tr' }))
        expect(container.querySelector('[role="status"]')?.textContent).toMatch(
            /gösterilemiyor/
        )
        expect(container.querySelectorAll('h2')).toHaveLength(0)
        expect((await axe(container)).violations).toEqual([])
    })
})
