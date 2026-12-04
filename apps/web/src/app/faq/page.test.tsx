import { cleanup, render } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { axe } from 'vitest-axe'

import { jsonLdTypes, meta, stubSiteEnv } from '@/test/fixtures'

const loadFaqs = vi.fn()

vi.mock('@/features/landing/loaders', () => ({ loadFaqs }))

const { default: Page, metadata } = await import('./page')

const faq = (id: string, answer: string) => ({
    ...meta,
    answer,
    id,
    question: `${id}?`,
    sequence: 1,
})

beforeEach(stubSiteEnv)
afterEach(() => {
    cleanup()
    vi.unstubAllEnvs()
})

describe('faq page', () => {
    it('lists every question, keeps line breaks and publishes the FAQPage data', async () => {
        loadFaqs.mockResolvedValue([faq('a', '1. bir\n2. iki'), faq('b', 'x')])
        const { container } = render(await Page())
        expect(container.querySelector('h1')?.textContent).toBe(
            'Sormak istediğin bishy var mı?'
        )
        await vi.waitFor(
            () => {
                expect(
                    [
                        ...container.querySelectorAll(
                            'h3 > button[slot="trigger"]'
                        ),
                    ].map(node => node.textContent)
                ).toEqual(['a?', 'b?'])
                expect(
                    container
                        .querySelector('h3 > button[slot="trigger"]')
                        ?.closest('h3')?.parentElement?.className
                ).toContain('whitespace-pre-line')
            },
            { timeout: 10_000 }
        )
        expect(metadata.title).toBe('SSS')
        expect(metadata.alternates?.canonical).toBe('/faq')
        expect(jsonLdTypes(container)).toEqual(['FAQPage', 'BreadcrumbList'])
        expect((await axe(container)).violations).toEqual([])
    })

    it('renders an empty state and no FAQPage data when there are no questions', async () => {
        loadFaqs.mockResolvedValue([])
        const { container } = render(await Page())
        expect(container.querySelector('[role="status"]')).not.toBeNull()
        expect(container.querySelector('h1')).toBeNull()
        expect(jsonLdTypes(container)).toEqual(['BreadcrumbList'])
        expect((await axe(container)).violations).toEqual([])
    })
})
