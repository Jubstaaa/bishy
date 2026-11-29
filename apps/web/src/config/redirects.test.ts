import { campaignDocuments } from '@bishy/content/slugs'
import { describe, expect, it } from 'vitest'

import { redirects } from './redirects'
import { ROUTES } from './site'

describe('redirects', () => {
    it('only points at pages that exist', () => {
        const known = new Set([
            ...ROUTES.map(route => route.path),
            ...campaignDocuments.map(document => `/docs/${document.slug}`),
        ])
        const targets = redirects
            .map(redirect => redirect.destination)
            .filter(destination => !destination.includes(':'))
        expect(targets.length).toBeGreaterThan(0)
        for (const target of targets) {
            expect(known.has(target), target).toBe(true)
        }
    })

    it('is permanent and has no duplicate source', () => {
        const sources = redirects.map(redirect => redirect.source)
        expect(new Set(sources).size).toBe(sources.length)
        expect(redirects.every(redirect => redirect.permanent)).toBe(true)
    })

    it('maps every old public document URL, with and without the locale prefix', () => {
        const map = new Map(redirects.map(r => [r.source, r.destination]))
        for (const prefix of ['', '/tr', '/en']) {
            expect(map.get(`${prefix}/cookie-policy`)).toBe('/cerez-politikasi')
            expect(map.get(`${prefix}/privacy-policy`)).toBe(
                '/aydinlatma-metni'
            )
            expect(map.get(`${prefix}/usage-agreement`)).toBe(
                '/kullanim-sozlesmesi'
            )
            expect(map.get(`${prefix}/minted-docs/uyelik-sozlesmesi`)).toBe(
                '/docs/uyelik-sozlesmesi'
            )
        }
    })

    it('lists the specific legacy pages before the locale catch-all', () => {
        const specific = redirects.findIndex(r => r.source === '/tr/contact')
        const catchAll = redirects.findIndex(r => r.source === '/tr/:path*')
        expect(specific).toBeLessThan(catchAll)
    })
})
