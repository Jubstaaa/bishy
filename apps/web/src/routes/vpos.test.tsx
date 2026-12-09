import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { axe } from 'vitest-axe'

import { jsonLdTypes, stubSiteEnv } from '@/test/fixtures'

import { vposMetadata, VposPage } from './vpos'

const metadata = vposMetadata('tr')

class IdleObserver {
    disconnect(): void {
        return undefined
    }
    observe(): void {
        return undefined
    }
    unobserve(): void {
        return undefined
    }
}

class VisibleObserver {
    constructor(private readonly callback: IntersectionObserverCallback) {}
    disconnect(): void {
        return undefined
    }
    observe(target: Element): void {
        this.callback(
            [
                {
                    intersectionRatio: 1,
                    isIntersecting: true,
                    target,
                } as IntersectionObserverEntry,
            ],
            this as unknown as IntersectionObserver
        )
    }
    unobserve(): void {
        return undefined
    }
}

beforeEach(() => {
    stubSiteEnv()
    vi.stubGlobal('IntersectionObserver', VisibleObserver)
})
afterEach(() => {
    cleanup()
    vi.unstubAllEnvs()
    vi.unstubAllGlobals()
})

describe('vpos page', () => {
    it('has one h1, the title, the canonical and a breadcrumb', () => {
        const { container } = render(<VposPage locale="tr" />)
        expect(container.querySelectorAll('h1')).toHaveLength(1)
        expect(container.querySelector('h1')?.textContent).toBe(
            'Hızlı ve Güvenli  Ödeme Alın'
        )
        expect(metadata.title).toBe('Sanal POS')
        expect(metadata.alternates?.canonical).toBe('/vpos')
        expect(jsonLdTypes(container)).toEqual(['BreadcrumbList'])
    })

    it('renders the form heading on the server and loads the form only once it is near', async () => {
        vi.stubGlobal('IntersectionObserver', IdleObserver)
        const { container } = render(<VposPage locale="tr" />)
        expect(container.querySelector('section#form h2')?.textContent).toBe(
            'Vpos Başvurusu'
        )
        expect(container.querySelector('section#form form')).toBeNull()
    })

    it('contains the application form that the call to action points at', async () => {
        const { container } = render(<VposPage locale="tr" />)
        await vi.waitFor(
            () => {
                expect(
                    container.querySelector('[aria-current="step"]')
                        ?.textContent
                ).toBe('1. Şirket Bilgileri')
            },
            { timeout: 10_000 }
        )
        expect(container.querySelector('section#form h2')?.textContent).toBe(
            'Vpos Başvurusu'
        )
    })

    it('stays on the first step and names the missing fields when Devam is pressed on an empty form', async () => {
        const { container } = render(<VposPage locale="tr" />)
        fireEvent.click(await screen.findByRole('button', { name: 'Devam' }))
        await vi.waitFor(() => {
            expect(
                container.querySelectorAll('section#form [data-invalid]').length
            ).toBeGreaterThan(0)
        })
        expect(
            container.querySelector('[aria-current="step"]')?.textContent
        ).toBe('1. Şirket Bilgileri')
        expect(container.textContent).toContain('Bu alan zorunludur.')
    })

    it('has no axe violations', async () => {
        const { container } = render(<VposPage locale="tr" />)
        await screen.findByRole('button', { name: 'Devam' })
        expect((await axe(container)).violations).toEqual([])
    })
})
