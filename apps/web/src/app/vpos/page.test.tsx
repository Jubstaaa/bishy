import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { axe } from 'vitest-axe'

import { jsonLdTypes, stubSiteEnv } from '@/test/fixtures'

import Page, { metadata } from './page'

beforeEach(stubSiteEnv)
afterEach(() => {
    cleanup()
    vi.unstubAllEnvs()
})

describe('vpos page', () => {
    it('has one h1, the title, the canonical and a breadcrumb', () => {
        const { container } = render(<Page />)
        expect(container.querySelectorAll('h1')).toHaveLength(1)
        expect(container.querySelector('h1')?.textContent).toBe(
            'Hızlı ve Güvenli  Ödeme Alın'
        )
        expect(metadata.title).toBe('Sanal POS')
        expect(metadata.alternates?.canonical).toBe('/vpos')
        expect(jsonLdTypes(container)).toEqual(['BreadcrumbList'])
    })

    it('contains the application form that the call to action points at', () => {
        const { container } = render(<Page />)
        expect(container.querySelector('section#form h2')?.textContent).toBe(
            'Vpos Başvurusu'
        )
        expect(
            container.querySelector('[aria-current="step"]')?.textContent
        ).toBe('1. Şirket Bilgileri')
    })

    it('stays on the first step and names the missing fields when Devam is pressed on an empty form', async () => {
        const { container } = render(<Page />)
        fireEvent.click(screen.getByRole('button', { name: 'Devam' }))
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
        const { container } = render(<Page />)
        expect((await axe(container)).violations).toEqual([])
    })
})
