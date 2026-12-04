import { render } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { HeroGlobe } from '@/features/landing/hero-globe'

vi.mock('@/components/magicui/globe', () => ({
    Globe: () => <canvas data-testid="globe" />,
}))

function mediaQueries(matching: readonly string[]) {
    vi.stubGlobal('matchMedia', (query: string) => ({
        addEventListener: vi.fn(),
        matches: matching.includes(query),
        media: query,
        removeEventListener: vi.fn(),
    }))
}

afterEach(() => {
    vi.unstubAllGlobals()
    vi.useRealTimers()
})

describe('HeroGlobe', () => {
    it('stays empty when the visitor prefers reduced motion', async () => {
        vi.useFakeTimers()
        mediaQueries([
            '(min-width: 1024px)',
            '(prefers-reduced-motion: reduce)',
        ])
        const { container } = render(<HeroGlobe />)
        await vi.runAllTimersAsync()

        expect(container.innerHTML).toBe('')
    })

    it('stays empty on a narrow screen', async () => {
        vi.useFakeTimers()
        mediaQueries([])
        const { container } = render(<HeroGlobe />)
        await vi.runAllTimersAsync()

        expect(container.innerHTML).toBe('')
    })

    it('adds the globe, hidden from assistive technology, once the page is idle on a wide screen', async () => {
        mediaQueries(['(min-width: 1024px)'])
        const { container, findByTestId } = render(<HeroGlobe />)

        await findByTestId('globe', undefined, { timeout: 4000 })
        expect(container.firstElementChild?.getAttribute('aria-hidden')).toBe(
            'true'
        )
    })
})
