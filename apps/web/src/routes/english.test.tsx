import { cleanup, render } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { stubSiteEnv } from '@/test/fixtures'

const loadFaqs = vi.fn()

vi.mock('@/lib/loaders', () => ({ loadFaqs }))

const { faqMetadata, FaqPage } = await import('./faq')
const { vposMetadata, VposPage } = await import('./vpos')

beforeEach(stubSiteEnv)
afterEach(() => {
    cleanup()
    vi.unstubAllEnvs()
})

describe('English pages', () => {
    it('asks the API for English content and links to the English counterparts', async () => {
        loadFaqs.mockResolvedValue([])
        const { container } = render(await FaqPage({ locale: 'en' }))
        expect(loadFaqs).toHaveBeenCalledWith(expect.any(String), 'en')
        expect(container.textContent).toContain(
            "We can't show the frequently asked questions right now."
        )
        const crumbs = container.querySelector(
            'script[type="application/ld+json"]'
        )?.textContent
        expect(crumbs).toContain('/en/faq')
    })

    it('has English metadata with Turkish and English alternates', () => {
        const metadata = faqMetadata('en')
        expect(metadata.title).toBe('FAQ')
        expect(metadata.alternates).toMatchObject({
            canonical: '/en/faq',
            languages: { en: '/en/faq', tr: '/faq' },
        })
        expect(vposMetadata('en').openGraph).toMatchObject({
            locale: 'en_US',
        })
    })

    it('renders the virtual POS page in English', () => {
        const { container } = render(<VposPage locale="en" />)
        expect(container.querySelector('h1')?.textContent).toContain('Get Paid')
        expect(
            container.querySelector('a[href="#form"]')?.textContent
        ).toContain('Apply Now')
    })
})
