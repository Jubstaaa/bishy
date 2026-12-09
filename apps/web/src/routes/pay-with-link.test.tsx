import { cleanup, render } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { axe } from 'vitest-axe'

import { jsonLdTypes, stubSiteEnv } from '@/test/fixtures'

import { payWithLinkMetadata, PayWithLinkPage } from './pay-with-link'

const metadata = payWithLinkMetadata('tr')

beforeEach(stubSiteEnv)
afterEach(() => {
    cleanup()
    vi.unstubAllEnvs()
})

describe('pay-with-link page', () => {
    it('has one h1, the title, the canonical and a breadcrumb', () => {
        const { container } = render(<PayWithLinkPage locale="tr" />)
        expect(container.querySelectorAll('h1')).toHaveLength(1)
        expect(container.querySelector('h1')?.textContent).toBe(
            'Kolay ve Güvenli  Ödeme Deneyimi'
        )
        expect(metadata.title).toBe('Link ile Öde')
        expect(metadata.alternates?.canonical).toBe('/pay-with-link')
        expect(jsonLdTypes(container)).toEqual(['BreadcrumbList'])
    })

    it('sends the call to action to the application form and describes every image', () => {
        const { container } = render(<PayWithLinkPage locale="tr" />)
        const targets = [...container.querySelectorAll('a')]
            .map(link => link.getAttribute('href'))
            .filter(href => href?.includes('#form'))
        expect(targets).toEqual(['/vpos#form', '/vpos#form'])
        for (const image of container.querySelectorAll('img')) {
            expect(image.getAttribute('alt')).not.toBe('')
        }
    })

    it('has no axe violations and keeps the heading order', async () => {
        const { container } = render(<PayWithLinkPage locale="tr" />)
        const levels = [...container.querySelectorAll('h1,h2,h3')].map(node =>
            Number(node.tagName[1])
        )
        for (const [index, level] of levels.entries()) {
            expect(level - (levels[index - 1] ?? 1)).toBeLessThanOrEqual(1)
        }
        expect((await axe(container)).violations).toEqual([])
    })
})
